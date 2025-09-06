import CharacterCreator from './components/CharacterCreator';

function App() {
  return (
    <div className="min-h-screen bg-eclipse-900 text-eclipse-50">
      <div className="container mx-auto py-8 px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Crown Eclipse</h1>
          <h2 className="text-xl text-eclipse-300">Character Creator</h2>
        </header>
        <CharacterCreator />
      </div>
    </div>
  );
}

export default App;