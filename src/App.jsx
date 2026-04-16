import ProfileCard from './profileCard'; // 1. Import your component

function App() {
  return (
    // 2. We use Tailwind here to center the card on the screen
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      
      <ProfileCard /> 
      
    </div>
  );
}

export default App;