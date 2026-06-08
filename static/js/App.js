const _origError = console.error;
console.error = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('Each child in a list')) return;
  _origError.apply(console, args);
};

const App = () => {
  const { HeroSection, CapabilitiesSection } = window;
  return (
    <React.Fragment>
      <HeroSection />
      <CapabilitiesSection />
    </React.Fragment>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
