import AmbientGlow from './AmbientGlow';
import GlassCard from './GlassCard';
import TextContent from './TextContent';

const HeroIntro = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Layer 1: Ambient Background */}
      <AmbientGlow />

      {/* Layer 2: The Interactive Card */}
      <GlassCard>
        {/* Layer 3: Typography */}
        <TextContent />
      </GlassCard>
    </section>
  );
};

export default HeroIntro;