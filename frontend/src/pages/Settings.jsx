import { useAppContext } from '../context/AppContext';

const Settings = () => {
  const { theme, setTheme } = useAppContext();

  return (
    <section className="page-panel panel">
      <div className="panel-heading">
        <div>
          <h2>Settings</h2>
          <p>Customize your trading terminal preferences and visuals.</p>
        </div>
      </div>
      <div className="settings-grid">
        <div className="settings-card">
          <h3>Theme</h3>
          <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </div>
    </section>
  );
};

export default Settings;
