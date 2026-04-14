import React, { useState } from 'react';
import { Button, Modal, Checkbox, Select, SelectItem, Loading } from '@carbon/react';
import { DocumentPdf, Download } from '@carbon/icons-react';
import type { Module } from '../types/snt';

interface PDFExportProps {
  module: Module;
  moduleId: string;
}

export function PDFExport({ module, moduleId }: PDFExportProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [includeQuiz, setIncludeQuiz] = useState(false);
  const [includeImages, setIncludeImages] = useState(true);
  const [includeCode, setIncludeCode] = useState(true);
  const [pageSize, setPageSize] = useState('A4');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSectionToggle = (sectionId: string, checked: boolean) => {
    if (checked) {
      setSelectedSections(prev => [...prev, sectionId]);
    } else {
      setSelectedSections(prev => prev.filter(id => id !== sectionId));
    }
  };

  const selectAllSections = () => {
    setSelectedSections(module.sections.map(s => s.id));
  };

  const deselectAllSections = () => {
    setSelectedSections([]);
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      // Dynamically import jsPDF to avoid SSR issues
      const { default: jsPDF } = await import('jspdf');
      
      const doc = new jsPDF(pageSize === 'A4' ? 'p' : 'l', 'mm', pageSize);
      let yPosition = 20;
      const pageHeight = doc.internal.pageSize.height;
      const pageWidth = doc.internal.pageSize.width;
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);
      
      // Helper function to add new page if needed
      const checkNewPage = (requiredSpace = 20) => {
        if (yPosition + requiredSpace > pageHeight - margin) {
          doc.addPage();
          yPosition = margin;
        }
      };

      // Helper function to add wrapped text
      const addWrappedText = (text: string, fontSize = 11, maxWidth = contentWidth) => {
        doc.setFontSize(fontSize);
        const lines = doc.splitTextToSize(text, maxWidth);
        lines.forEach((line: string) => {
          checkNewPage();
          doc.text(line, margin, yPosition);
          yPosition += fontSize * 0.5;
        });
        yPosition += 5;
      };

      // En-tête du document
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text(module.title, margin, yPosition);
      yPosition += 15;

      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(module.description, margin, yPosition);
      yPosition += 10;

      // Date de génération
      doc.setFontSize(10);
      doc.setTextColor(128, 128, 128);
      doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, margin, yPosition);
      yPosition += 15;
      doc.setTextColor(0, 0, 0);

      // Objectifs pédagogiques
      if (module.objectives && module.objectives.length > 0) {
        checkNewPage(30);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Objectifs pédagogiques', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        module.objectives.forEach((objective, index) => {
          checkNewPage();
          doc.text(`• ${objective}`, margin + 5, yPosition);
          yPosition += 6;
        });
        yPosition += 10;
      }

      // Sections sélectionnées
      for (const section of module.sections) {
        if (!selectedSections.includes(section.id)) continue;

        checkNewPage(30);
        
        // Titre de section
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(section.title, margin, yPosition);
        yPosition += 10;

        // Contenu de la section
        if (section.content) {
          doc.setFont('helvetica', 'normal');
          
          // Nettoyer le contenu Markdown pour le PDF
          let cleanContent = section.content
            .replace(/#{1,6}\s*/g, '') // Supprimer les headers markdown
            .replace(/\*\*(.*?)\*\*/g, '$1') // Supprimer le bold markdown
            .replace(/\*(.*?)\*/g, '$1') // Supprimer l'italic markdown
            .replace(/`(.*?)`/g, '$1') // Supprimer les code inline
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'); // Supprimer les liens markdown

          // Traiter les blocs de code si inclus
          if (includeCode) {
            const codeBlocks = cleanContent.match(/```[\s\S]*?```/g);
            if (codeBlocks) {
              codeBlocks.forEach(block => {
                const code = block.replace(/```[\w]*\n?/g, '').replace(/```$/g, '');
                cleanContent = cleanContent.replace(block, `\n[CODE]\n${code}\n[/CODE]\n`);
              });
            }
          } else {
            cleanContent = cleanContent.replace(/```[\s\S]*?```/g, '[Code supprimé]');
          }

          // Diviser le contenu en paragraphes
          const paragraphs = cleanContent.split(/\n\s*\n/);
          
          paragraphs.forEach(paragraph => {
            if (paragraph.trim()) {
              if (paragraph.includes('[CODE]')) {
                // Bloc de code
                const codeContent = paragraph.replace(/\[CODE\]|\[\/CODE\]/g, '').trim();
                if (codeContent) {
                  checkNewPage(20);
                  doc.setFontSize(9);
                  doc.setFont('courier', 'normal');
                  doc.setFillColor(245, 245, 245);
                  doc.rect(margin, yPosition - 3, contentWidth, codeContent.split('\n').length * 4 + 6, 'F');
                  
                  const codeLines = codeContent.split('\n');
                  codeLines.forEach(line => {
                    checkNewPage();
                    doc.text(line, margin + 3, yPosition);
                    yPosition += 4;
                  });
                  yPosition += 8;
                  doc.setFont('helvetica', 'normal');
                  doc.setFontSize(11);
                }
              } else {
                // Paragraphe normal
                addWrappedText(paragraph.trim());
              }
            }
          });
        }

        // Informations sur les simulateurs/playgrounds
        if (section.type === 'simulator' && section.simulator) {
          checkNewPage(15);
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.text('Simulateur interactif:', margin, yPosition);
          yPosition += 8;
          
          doc.setFontSize(11);
          doc.setFont('helvetica', 'normal');
          doc.text(`Type: ${section.simulator.type}`, margin + 5, yPosition);
          yPosition += 6;
          if (section.simulator.title) {
            doc.text(`Titre: ${section.simulator.title}`, margin + 5, yPosition);
            yPosition += 6;
          }
          if (section.simulator.description) {
            addWrappedText(`Description: ${section.simulator.description}`, 11, contentWidth - 5);
          }
        }

        if (section.type === 'playground' && section.playground) {
          checkNewPage(15);
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.text('Playground Python:', margin, yPosition);
          yPosition += 8;
          
          if (section.playground.title) {
            doc.setFontSize(11);
            doc.setFont('helvetica', 'normal');
            doc.text(`Titre: ${section.playground.title}`, margin + 5, yPosition);
            yPosition += 6;
          }
          
          if (includeCode && section.playground.code) {
            checkNewPage(20);
            doc.setFontSize(9);
            doc.setFont('courier', 'normal');
            doc.setFillColor(245, 245, 245);
            
            const codeLines = section.playground.code.split('\n');
            const codeHeight = codeLines.length * 4 + 6;
            doc.rect(margin, yPosition - 3, contentWidth, codeHeight, 'F');
            
            codeLines.forEach(line => {
              checkNewPage();
              doc.text(line.substring(0, 100), margin + 3, yPosition); // Limiter la largeur
              yPosition += 4;
            });
            yPosition += 8;
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(11);
          }
        }

        yPosition += 10;
      }

      // Quiz si inclus
      if (includeQuiz && module.quiz && module.quiz.length > 0) {
        checkNewPage(40);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Quiz d\'évaluation', margin, yPosition);
        yPosition += 15;

        module.quiz.forEach((question, index) => {
          checkNewPage(25);
          
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          addWrappedText(`Question ${index + 1}: ${question.question}`, 12);
          
          doc.setFontSize(11);
          doc.setFont('helvetica', 'normal');
          question.options.forEach((option, optIndex) => {
            checkNewPage();
            const isCorrect = optIndex === question.correctAnswer;
            if (isCorrect) {
              doc.setFont('helvetica', 'bold');
              doc.text(`✓ ${String.fromCharCode(65 + optIndex)}) ${option}`, margin + 10, yPosition);
              doc.setFont('helvetica', 'normal');
            } else {
              doc.text(`${String.fromCharCode(65 + optIndex)}) ${option}`, margin + 10, yPosition);
            }
            yPosition += 6;
          });
          
          if (question.explanation) {
            yPosition += 3;
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            addWrappedText(`Explication: ${question.explanation}`, 10);
            doc.setTextColor(0, 0, 0);
          }
          
          yPosition += 8;
        });
      }

      // Sources si disponibles
      if (module.sources && module.sources.length > 0) {
        checkNewPage(30);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Sources et références', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        module.sources.forEach((source, index) => {
          checkNewPage();
          doc.text(`${index + 1}. ${source}`, margin, yPosition);
          yPosition += 5;
        });
      }

      // Pied de page sur toutes les pages
      const totalPages = doc.internal.pages.length - 1;
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(
          `Cours SNT - ${module.title} - Page ${i}/${totalPages}`,
          pageWidth / 2,
          pageHeight - 10,
          { align: 'center' }
        );
      }

      // Télécharger le PDF
      const fileName = `SNT_${moduleId}_${module.title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
      doc.save(fileName);
      
    } catch (error) {
      console.error('Erreur lors de la génération du PDF:', error);
      alert('Erreur lors de la génération du PDF. Veuillez réessayer.');
    } finally {
      setIsGenerating(false);
      setModalOpen(false);
    }
  };

  return (
    <>
      <Button
        kind="tertiary"
        size="sm"
        renderIcon={DocumentPdf}
        onClick={() => setModalOpen(true)}
      >
        Exporter en PDF
      </Button>

      <Modal
        open={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        modalHeading="Exporter le cours en PDF"
        primaryButtonText={isGenerating ? "Génération..." : "Générer PDF"}
        secondaryButtonText="Annuler"
        onRequestSubmit={generatePDF}
        onSecondarySubmit={() => setModalOpen(false)}
        primaryButtonDisabled={selectedSections.length === 0 || isGenerating}
        size="lg"
      >
        <div style={{ marginBottom: '1rem' }}>
          <h4 style={{ marginBottom: '0.5rem' }}>Sélectionner les sections à inclure:</h4>
          <div style={{ marginBottom: '1rem' }}>
            <Button kind="ghost" size="sm" onClick={selectAllSections} style={{ marginRight: '0.5rem' }}>
              Tout sélectionner
            </Button>
            <Button kind="ghost" size="sm" onClick={deselectAllSections}>
              Tout désélectionner
            </Button>
          </div>
          
          <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ccc', padding: '0.5rem', borderRadius: '4px' }}>
            {module.sections.map(section => (
              <Checkbox
                key={section.id}
                id={`section-${section.id}`}
                labelText={section.title}
                checked={selectedSections.includes(section.id)}
                onChange={(event, { checked }) => handleSectionToggle(section.id, checked)}
                style={{ marginBottom: '0.5rem' }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h4 style={{ marginBottom: '0.5rem' }}>Options d'export:</h4>
            <Checkbox
              id="include-quiz"
              labelText="Inclure le quiz"
              checked={includeQuiz}
              onChange={(event, { checked }) => setIncludeQuiz(checked)}
              style={{ marginBottom: '0.5rem' }}
            />
            <Checkbox
              id="include-code"
              labelText="Inclure le code source"
              checked={includeCode}
              onChange={(event, { checked }) => setIncludeCode(checked)}
              style={{ marginBottom: '0.5rem' }}
            />
            <Checkbox
              id="include-images"
              labelText="Inclure les références d'images"
              checked={includeImages}
              onChange={(event, { checked }) => setIncludeImages(checked)}
            />
          </div>
          
          <div>
            <Select
              id="page-size"
              labelText="Format de page"
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value)}
            >
              <SelectItem value="A4" text="A4 Portrait" />
              <SelectItem value="A3" text="A3 Portrait" />
              <SelectItem value="letter" text="Letter (US)" />
            </Select>
          </div>
        </div>

        {isGenerating && (
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <Loading description="Génération du PDF en cours..." />
          </div>
        )}

        <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '1rem' }}>
          <strong>Note:</strong> Le PDF contiendra le texte formaté sans les éléments interactifs (simulateurs, vidéos). 
          Les codes et quiz peuvent être inclus selon vos préférences.
        </div>
      </Modal>
    </>
  );
}