
import Homepage from './components/Homepage';
import GlobalContextsProvider from './components/plasmic/beginners_guide_website_in_3_minutes/PlasmicGlobalContextsProvider'

function App() {
  return (<GlobalContextsProvider><Homepage /></GlobalContextsProvider>);
}

export default App;
  