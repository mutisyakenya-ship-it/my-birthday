
import './PageTransition.css';

interface PageTransitionProps {
  active: boolean;
  onComplete: () => void;
}

function PageTransition({ active, onComplete }: PageTransitionProps) {
  return (
    <div
      className={`page-transition ${
        active ? 'page-transition--active' : ''
      }`}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && active) {
          onComplete();
        }
      }}
      aria-hidden="true"
    >
      <div className="portal-backdrop" />

      <div className="portal-atmosphere" />

      <div className="portal-scene">
        <div className="portal-vortex">

          <div className="portal-vortex__ring portal-vortex__ring--outer" />

          <div className="portal-vortex__ring portal-vortex__ring--second" />

          <div className="portal-vortex__ring portal-vortex__ring--middle" />

          <div className="portal-vortex__ring portal-vortex__ring--inner" />

          <div className="portal-vortex__swirl portal-vortex__swirl--one" />

          <div className="portal-vortex__swirl portal-vortex__swirl--two" />

          <div className="portal-vortex__core-glow" />

          <div className="portal-vortex__core" />

        </div>

        <div className="portal-particles" />

        <div className="portal-streaks" />

        <div className="portal-orbit portal-orbit--one" />

        <div className="portal-orbit portal-orbit--two" />
      </div>

      <div className="portal-flash" />
    </div>
  );
}

export default PageTransition;
