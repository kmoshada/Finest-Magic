import './App.css';
import Editor from './components/Editor';

function App({ viewer = false }) {
  return (
    <div className="App">
      <Editor viewer={viewer} />
    </div>
  );
}

export default App;
