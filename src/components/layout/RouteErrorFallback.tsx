import { useRouteError, isRouteErrorResponse } from 'react-router-dom';

export function RouteErrorFallback() {
  const error = useRouteError();
  let detail = '';
  if (isRouteErrorResponse(error)) {
    detail = `${error.status} ${error.statusText}`;
  } else if (error instanceof Error) {
    detail = error.message;
  } else if (typeof error === 'string') {
    detail = error;
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        backgroundColor: '#030714',
        color: '#f8fafc',
        fontFamily: 'Inter, system-ui, sans-serif',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '520px',
          width: '100%',
          padding: '32px 28px',
          borderRadius: '16px',
          background: 'rgba(10, 24, 50, 0.72)',
          border: '1px solid rgba(45, 212, 191, 0.28)',
        }}
      >
        <p
          style={{
            margin: '0 0 8px',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#00ff41',
          }}
        >
          AssurLeadCom
        </p>
        <h1
          style={{
            margin: '0 0 12px',
            fontSize: '22px',
            fontWeight: 800,
          }}
        >
          Une erreur d&apos;affichage est survenue
        </h1>
        <p
          style={{
            margin: '0 0 20px',
            fontSize: '14px',
            lineHeight: 1.55,
            color: '#cbd5e1',
          }}
        >
          Veuillez recharger la page. Si le problème persiste, retournez à l&apos;accueil.
        </p>
        {detail && (
          <pre
            style={{
              margin: '0 0 20px',
              padding: '10px 12px',
              borderRadius: '8px',
              background: 'rgba(3, 8, 22, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#fca5a5',
              fontSize: '12px',
              textAlign: 'left',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {detail}
          </pre>
        )}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              border: 'none',
              background: '#00ff41',
              color: '#030714',
              fontWeight: 700,
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Recharger la page
          </button>
          <a
            href="/"
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              border: '1px solid rgba(45, 212, 191, 0.45)',
              color: '#f8fafc',
              fontWeight: 600,
              fontSize: '14px',
              textDecoration: 'none',
            }}
          >
            Accueil
          </a>
        </div>
      </div>
    </div>
  );
}
