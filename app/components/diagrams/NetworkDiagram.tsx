import React from 'react';

interface NetworkDiagramProps {
  type: 'osi-tcpip' | 'tcp-handshake' | 'dns-resolution' | 'network-topology';
  title?: string;
}

export function NetworkDiagram({ type, title }: NetworkDiagramProps) {
  const renderOSITCPIP = () => (
    <div className="network-diagram osi-tcpip">
      <div className="models-comparison">
        <div className="model osi-model">
          <h4>Modèle OSI (7 couches)</h4>
          <div className="layer layer-7">
            <div className="layer-number">7</div>
            <div className="layer-info">
              <strong>Application</strong>
              <span>HTTP, FTP, SMTP, DNS</span>
            </div>
          </div>
          <div className="layer layer-6">
            <div className="layer-number">6</div>
            <div className="layer-info">
              <strong>Présentation</strong>
              <span>SSL/TLS, Compression</span>
            </div>
          </div>
          <div className="layer layer-5">
            <div className="layer-number">5</div>
            <div className="layer-info">
              <strong>Session</strong>
              <span>Sessions TCP, RPC</span>
            </div>
          </div>
          <div className="layer layer-4">
            <div className="layer-number">4</div>
            <div className="layer-info">
              <strong>Transport</strong>
              <span>TCP, UDP</span>
            </div>
          </div>
          <div className="layer layer-3">
            <div className="layer-number">3</div>
            <div className="layer-info">
              <strong>Réseau</strong>
              <span>IP, ICMP, OSPF</span>
            </div>
          </div>
          <div className="layer layer-2">
            <div className="layer-number">2</div>
            <div className="layer-info">
              <strong>Liaison</strong>
              <span>Ethernet, Wi-Fi</span>
            </div>
          </div>
          <div className="layer layer-1">
            <div className="layer-number">1</div>
            <div className="layer-info">
              <strong>Physique</strong>
              <span>Câbles, Fibres, Radio</span>
            </div>
          </div>
        </div>

        <div className="mapping-arrows">
          <div className="arrow-group app-group">
            <div className="arrow">→</div>
            <div className="arrow">→</div>
            <div className="arrow">→</div>
          </div>
          <div className="arrow-group transport-group">
            <div className="arrow">→</div>
          </div>
          <div className="arrow-group internet-group">
            <div className="arrow">→</div>
          </div>
          <div className="arrow-group access-group">
            <div className="arrow">→</div>
            <div className="arrow">→</div>
          </div>
        </div>

        <div className="model tcpip-model">
          <h4>Modèle TCP/IP (4 couches)</h4>
          <div className="layer layer-app">
            <div className="layer-number">4</div>
            <div className="layer-info">
              <strong>Application</strong>
              <span>HTTP, FTP, SMTP, DNS, DHCP</span>
            </div>
          </div>
          <div className="layer layer-transport">
            <div className="layer-number">3</div>
            <div className="layer-info">
              <strong>Transport</strong>
              <span>TCP, UDP</span>
            </div>
          </div>
          <div className="layer layer-internet">
            <div className="layer-number">2</div>
            <div className="layer-info">
              <strong>Internet</strong>
              <span>IP, ICMP, ARP</span>
            </div>
          </div>
          <div className="layer layer-access">
            <div className="layer-number">1</div>
            <div className="layer-info">
              <strong>Accès réseau</strong>
              <span>Ethernet, Wi-Fi, PPP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTCPHandshake = () => (
    <div className="network-diagram tcp-handshake">
      <div className="handshake-flow">
        <div className="endpoint client">
          <div className="device">
            <div className="device-icon">💻</div>
            <div className="device-label">Client</div>
          </div>
        </div>

        <div className="connection-steps">
          <div className="step step-1">
            <div className="arrow arrow-right">
              <div className="arrow-line"></div>
              <div className="arrow-head">→</div>
            </div>
            <div className="message">
              <div className="message-header">SYN</div>
              <div className="message-details">
                Seq = 1000<br/>
                Flags: SYN = 1
              </div>
            </div>
          </div>

          <div className="step step-2">
            <div className="arrow arrow-left">
              <div className="arrow-head">←</div>
              <div className="arrow-line"></div>
            </div>
            <div className="message">
              <div className="message-header">SYN-ACK</div>
              <div className="message-details">
                Seq = 2000, Ack = 1001<br/>
                Flags: SYN = 1, ACK = 1
              </div>
            </div>
          </div>

          <div className="step step-3">
            <div className="arrow arrow-right">
              <div className="arrow-line"></div>
              <div className="arrow-head">→</div>
            </div>
            <div className="message">
              <div className="message-header">ACK</div>
              <div className="message-details">
                Seq = 1001, Ack = 2001<br/>
                Flags: ACK = 1
              </div>
            </div>
          </div>

          <div className="connection-established">
            <div className="established-line">
              <div className="established-text">🔗 Connexion établie</div>
              <div className="data-flow">Échange de données...</div>
            </div>
          </div>
        </div>

        <div className="endpoint server">
          <div className="device">
            <div className="device-icon">🖥️</div>
            <div className="device-label">Serveur</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDNSResolution = () => (
    <div className="network-diagram dns-resolution">
      <div className="dns-flow">
        <div className="dns-client">
          <div className="device">
            <div className="device-icon">💻</div>
            <div className="device-label">Client</div>
          </div>
        </div>

        <div className="dns-steps">
          <div className="dns-step">
            <div className="step-number">1</div>
            <div className="step-arrow">→</div>
            <div className="dns-server recursive">
              <div className="server-icon">🏢</div>
              <div className="server-label">Résolveur<br/>Récursif</div>
            </div>
            <div className="query">Résoudre<br/>google.com</div>
          </div>

          <div className="dns-step">
            <div className="step-number">2</div>
            <div className="step-arrow">→</div>
            <div className="dns-server root">
              <div className="server-icon">🌐</div>
              <div className="server-label">Serveur<br/>Racine (.)</div>
            </div>
            <div className="query">Où est .com ?</div>
          </div>

          <div className="dns-step">
            <div className="step-number">3</div>
            <div className="step-arrow">→</div>
            <div className="dns-server tld">
              <div className="server-icon">🏛️</div>
              <div className="server-label">Serveur<br/>TLD (.com)</div>
            </div>
            <div className="query">Où est<br/>google.com ?</div>
          </div>

          <div className="dns-step">
            <div className="step-number">4</div>
            <div className="step-arrow">→</div>
            <div className="dns-server authoritative">
              <div className="server-icon">🎯</div>
              <div className="server-label">Serveur<br/>Autoritaire</div>
            </div>
            <div className="query">IP de<br/>google.com ?</div>
          </div>

          <div className="dns-response">
            <div className="response-arrow">←</div>
            <div className="ip-address">142.250.185.78</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNetworkTopology = () => (
    <div className="network-diagram network-topology">
      <div className="topology-container">
        <div className="internet-cloud">
          <div className="cloud-icon">☁️</div>
          <div className="cloud-label">Internet</div>
        </div>

        <div className="isp-connection">
          <div className="connection-line"></div>
          <div className="isp-box">
            <div className="isp-icon">🏢</div>
            <div className="isp-label">FAI</div>
          </div>
        </div>

        <div className="home-network">
          <div className="router">
            <div className="device-box router-box">
              <div className="device-icon">📡</div>
              <div className="device-label">Routeur/Box</div>
              <div className="ip-info">192.168.1.1</div>
            </div>
          </div>

          <div className="local-devices">
            <div className="device-group">
              <div className="device-box">
                <div className="device-icon">💻</div>
                <div className="device-label">PC</div>
                <div className="ip-info">192.168.1.10</div>
              </div>
              <div className="connection-line-local"></div>
            </div>

            <div className="device-group">
              <div className="device-box">
                <div className="device-icon">📱</div>
                <div className="device-label">Smartphone</div>
                <div className="ip-info">192.168.1.11</div>
              </div>
              <div className="connection-line-local wifi"></div>
            </div>

            <div className="device-group">
              <div className="device-box">
                <div className="device-icon">📺</div>
                <div className="device-label">Smart TV</div>
                <div className="ip-info">192.168.1.12</div>
              </div>
              <div className="connection-line-local wifi"></div>
            </div>

            <div className="device-group">
              <div className="device-box">
                <div className="device-icon">🖨️</div>
                <div className="device-label">Imprimante</div>
                <div className="ip-info">192.168.1.13</div>
              </div>
              <div className="connection-line-local wifi"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDiagram = () => {
    switch (type) {
      case 'osi-tcpip':
        return renderOSITCPIP();
      case 'tcp-handshake':
        return renderTCPHandshake();
      case 'dns-resolution':
        return renderDNSResolution();
      case 'network-topology':
        return renderNetworkTopology();
      default:
        return <div>Diagramme non disponible</div>;
    }
  };

  return (
    <div className="network-diagram-container">
      {title && <h3 className="diagram-title">{title}</h3>}
      {renderDiagram()}
      
      <style jsx>{`
        .network-diagram-container {
          margin: 2rem 0;
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid #e0e0e0;
        }
        
        .diagram-title {
          text-align: center;
          margin-bottom: 1.5rem;
          color: #333;
          font-size: 1.25rem;
        }

        /* OSI vs TCP/IP Diagram */
        .osi-tcpip .models-comparison {
          display: flex;
          justify-content: space-between;
          align-items: stretch;
          gap: 2rem;
        }

        .model {
          flex: 1;
          background: white;
          border-radius: 8px;
          padding: 1rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .model h4 {
          text-align: center;
          margin-bottom: 1rem;
          color: #0f62fe;
          font-weight: bold;
        }

        .layer {
          display: flex;
          align-items: center;
          margin-bottom: 0.5rem;
          padding: 0.75rem;
          border-radius: 4px;
          border-left: 4px solid;
        }

        .layer-number {
          font-weight: bold;
          font-size: 1.2rem;
          width: 30px;
          text-align: center;
          margin-right: 1rem;
        }

        .layer-info {
          flex: 1;
        }

        .layer-info strong {
          display: block;
          margin-bottom: 0.25rem;
        }

        .layer-info span {
          font-size: 0.875rem;
          color: #666;
        }

        /* OSI Layer Colors */
        .layer-7 { background: #ffe6e6; border-left-color: #d32f2f; }
        .layer-6 { background: #fff3e0; border-left-color: #f57c00; }
        .layer-5 { background: #fff8e1; border-left-color: #fbc02d; }
        .layer-4 { background: #e8f5e8; border-left-color: #388e3c; }
        .layer-3 { background: #e3f2fd; border-left-color: #1976d2; }
        .layer-2 { background: #f3e5f5; border-left-color: #7b1fa2; }
        .layer-1 { background: #fce4ec; border-left-color: #c2185b; }

        /* TCP/IP Layer Colors */
        .layer-app { background: #ffe6e6; border-left-color: #d32f2f; }
        .layer-transport { background: #e8f5e8; border-left-color: #388e3c; }
        .layer-internet { background: #e3f2fd; border-left-color: #1976d2; }
        .layer-access { background: #f3e5f5; border-left-color: #7b1fa2; }

        .mapping-arrows {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          align-items: center;
          min-width: 60px;
        }

        .arrow-group {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .arrow {
          font-size: 1.5rem;
          color: #0f62fe;
          font-weight: bold;
        }

        /* TCP Handshake Diagram */
        .tcp-handshake .handshake-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 2rem 0;
        }

        .endpoint {
          flex: 0 0 120px;
        }

        .device {
          text-align: center;
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .device-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .device-label {
          font-weight: bold;
          color: #333;
        }

        .connection-steps {
          flex: 1;
          margin: 0 2rem;
          position: relative;
        }

        .step {
          display: flex;
          align-items: center;
          margin-bottom: 2rem;
          position: relative;
        }

        .arrow-right {
          justify-content: flex-start;
        }

        .arrow-left {
          justify-content: flex-end;
          flex-direction: row-reverse;
        }

        .arrow-line {
          height: 2px;
          background: #0f62fe;
          flex: 1;
          margin: 0 0.5rem;
        }

        .arrow-head {
          font-size: 1.5rem;
          color: #0f62fe;
          font-weight: bold;
        }

        .message {
          position: absolute;
          background: white;
          padding: 0.75rem;
          border-radius: 6px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          border: 1px solid #e0e0e0;
          min-width: 150px;
        }

        .step-1 .message { top: -60px; left: 20%; }
        .step-2 .message { top: -60px; right: 20%; }
        .step-3 .message { top: -60px; left: 20%; }

        .message-header {
          font-weight: bold;
          color: #0f62fe;
          margin-bottom: 0.25rem;
        }

        .message-details {
          font-size: 0.75rem;
          color: #666;
          line-height: 1.4;
        }

        .connection-established {
          text-align: center;
          margin-top: 1rem;
        }

        .established-line {
          background: #198038;
          color: white;
          padding: 1rem;
          border-radius: 6px;
        }

        .established-text {
          font-weight: bold;
          margin-bottom: 0.5rem;
        }

        .data-flow {
          font-size: 0.875rem;
          opacity: 0.9;
        }

        /* DNS Resolution Diagram */
        .dns-resolution .dns-flow {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .dns-client {
          align-self: center;
        }

        .dns-steps {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .dns-step {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .step-number {
          background: #0f62fe;
          color: white;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .step-arrow {
          font-size: 1.5rem;
          color: #0f62fe;
          font-weight: bold;
        }

        .dns-server {
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          text-align: center;
          min-width: 100px;
        }

        .server-icon {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .server-label {
          font-size: 0.875rem;
          font-weight: bold;
          color: #333;
        }

        .query {
          background: #f0f7ff;
          padding: 0.5rem;
          border-radius: 4px;
          font-size: 0.875rem;
          color: #0f62fe;
          border: 1px solid #cce7ff;
        }

        .dns-response {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: 1rem;
        }

        .response-arrow {
          font-size: 1.5rem;
          color: #198038;
          font-weight: bold;
        }

        .ip-address {
          background: #e6f7e6;
          color: #198038;
          padding: 0.75rem 1rem;
          border-radius: 6px;
          font-weight: bold;
          font-family: monospace;
          border: 1px solid #c6e8c6;
        }

        /* Network Topology Diagram */
        .network-topology .topology-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .internet-cloud {
          text-align: center;
          background: #e3f2fd;
          padding: 1.5rem;
          border-radius: 50px;
          border: 2px solid #1976d2;
        }

        .cloud-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .cloud-label {
          font-weight: bold;
          color: #1976d2;
        }

        .isp-connection {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .connection-line {
          width: 3px;
          height: 50px;
          background: #666;
        }

        .isp-box {
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          text-align: center;
          border: 2px solid #f57c00;
        }

        .isp-icon {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .isp-label {
          font-weight: bold;
          color: #f57c00;
        }

        .home-network {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .router .device-box {
          background: #e8f5e8;
          border: 2px solid #388e3c;
        }

        .local-devices {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          width: 100%;
          max-width: 400px;
        }

        .device-group {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .device-box {
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          text-align: center;
          border: 2px solid #e0e0e0;
          min-width: 120px;
        }

        .ip-info {
          font-size: 0.75rem;
          color: #666;
          font-family: monospace;
          margin-top: 0.25rem;
        }

        .connection-line-local {
          width: 2px;
          height: 30px;
          background: #388e3c;
          margin: 0.5rem 0;
        }

        .connection-line-local.wifi {
          border-left: 2px dashed #7b1fa2;
          background: none;
        }

        @media (max-width: 768px) {
          .models-comparison {
            flex-direction: column;
            gap: 1rem;
          }
          
          .mapping-arrows {
            flex-direction: row;
            min-height: 40px;
            min-width: auto;
          }
          
          .handshake-flow {
            flex-direction: column;
            gap: 2rem;
          }
          
          .connection-steps {
            margin: 0;
          }
          
          .local-devices {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}