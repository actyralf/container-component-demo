import "./App.css";
import { Box } from "./components/Box";
import { Section } from "./components/Section";

function App() {
  return (
    <>
      <main>
        <h1>Test</h1>
        <Section>
          <Box>
            <h1>Box 1</h1>
          </Box>
        </Section>
        <Section>
          <Box>
            <h1>Box 2</h1>
          </Box>
          <Box>
            <h1>Box 3</h1>
          </Box>
        </Section>
        <Section>
          <Box>
            <h1>Box 2</h1>
          </Box>
          <Box>
            <h1>Box 3</h1>
          </Box>
          <Box>
            <h1>Box 3</h1>
          </Box>
        </Section>
      </main>
    </>
  );
}

export default App;
