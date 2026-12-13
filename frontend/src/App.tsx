import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PersonForm from './components/PersonForm';
import VaccineList from './components/VaccineList';
import VaccineRecordForm from './components/VaccineRecordForm';
import LoginForm from './components/LoginForm';
import { personService, vaccineService } from './services/api';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [persons, setPersons] = useState<any[]>([]);
  const [selectedPerson, setSelectedPerson] = useState<any | null>(null);
  const [masterVaccines, setMasterVaccines] = useState<any[]>([]);
  const [showPersonForm, setShowPersonForm] = useState(false);
  const [selectedVaccineToRegister, setSelectedVaccineToRegister] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar sesión guardada
  useEffect(() => {
    const savedUser = localStorage.getItem('vacuchile_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const loadData = async () => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const [personsRes, vaccinesRes] = await Promise.all([
        personService.getPersons(currentUser.id),
        vaccineService.getMasterVaccines()
      ]);
      setPersons(personsRes.data);
      setMasterVaccines(vaccinesRes.data);
    } catch (error) {
      console.error("Error cargando datos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      loadData();
    }
  }, [currentUser]);

  const handleLoginSuccess = (user: any) => {
    localStorage.setItem('vacuchile_user', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('vacuchile_user');
    setCurrentUser(null);
    setPersons([]);
    setSelectedPerson(null);
  };

  const handleAddPerson = async (personData: any) => {
    try {
      await personService.createPerson({ ...personData, usuarioId: currentUser.id });
      await loadData();
      setShowPersonForm(false);
    } catch (error) {
      alert("Error al guardar la persona");
    }
  };

  const handleRegisterVaccine = async (recordData: any) => {
    try {
      await vaccineService.registerApplication(recordData);
      await loadData();
      setSelectedVaccineToRegister(null);
    } catch (error) {
      alert("Error al registrar la vacuna");
    }
  };

  useEffect(() => {
    if (selectedPerson) {
      const updatedPerson = persons.find(p => p.id === selectedPerson.id);
      if (updatedPerson) {
        setSelectedPerson(updatedPerson);
      }
    }
  }, [persons]);

  const [view, setView] = useState<'vaccines' | 'manage'>('vaccines');
  const [editingPerson, setEditingPerson] = useState<any | null>(null);

  const handleUpdatePerson = async (personData: any) => {
    if (!editingPerson) return;
    try {
      await personService.updatePerson(editingPerson.id, personData);
      await loadData();
      setEditingPerson(null);
      alert("Perfil actualizado correctamente");
    } catch (error) {
      alert("Error al actualizar la persona");
    }
  };

  if (isLoading) {
    return <div className="section has-text-centered"><button className="button is-loading is-white is-large">Cargando...</button></div>;
  }

  if (!currentUser) {
    return <LoginForm onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app-container has-background-light" style={{ minHeight: '100vh' }}>
      <nav className="navbar is-primary" role="navigation" aria-label="main navigation">
        <div className="container">
          <div className="navbar-brand">
            <a className="navbar-item" href="/">
              <strong className="has-text-white is-size-4">VacuChile</strong>
            </a>
          </div>
          <div className="navbar-menu">
            <div className="navbar-start">
              <a className={`navbar-item has-text-white ${view === 'vaccines' ? 'is-active' : ''}`} onClick={() => setView('vaccines')}>
                Mis Vacunas
              </a>
              <a className={`navbar-item has-text-white ${view === 'manage' ? 'is-active' : ''}`} onClick={() => setView('manage')}>
                Gestionar Familia
              </a>
            </div>
            <div className="navbar-end">
              <div className="navbar-item has-text-white">
                Hola, {currentUser.nombre}
              </div>
              <div className="navbar-item">
                <button className="button is-light is-small" onClick={handleLogout}>Cerrar Sesión</button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <section className="section">
        <div className="container">
          {view === 'vaccines' ? (
            <div className="columns">
              {/* Sidebar: Lista de Familiares */}
              <div className="column is-3">
                <div className="box">
                  <div className="is-flex is-justify-content-space-between is-align-items-center mb-4">
                    <h3 className="title is-5 mb-0">Mi Familia</h3>
                    <button 
                      className="button is-small is-primary"
                      onClick={() => {
                        setSelectedPerson(null);
                        setShowPersonForm(true);
                      }}
                    >
                      + Añadir
                    </button>
                  </div>
                  {persons.length === 0 ? (
                    <p className="has-text-grey is-size-7">No hay integrantes registrados.</p>
                  ) : (
                    <div className="menu">
                      <ul className="menu-list">
                        {persons.map(p => (
                          <li key={p.id}>
                            <a 
                              className={selectedPerson?.id === p.id ? 'is-active' : ''}
                              onClick={() => {
                                setSelectedPerson(p);
                                setShowPersonForm(false);
                              }}
                            >
                              {p.nombre} {p.apellidos}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Main Content */}
              <div className="column is-9">
                {showPersonForm ? (
                  <PersonForm onAddPerson={handleAddPerson} onCancel={() => setShowPersonForm(false)} />
                ) : selectedPerson ? (
                  <VaccineList 
                    person={selectedPerson} 
                    masterVaccines={masterVaccines}
                    onRegisterApplication={(vaccineId) => {
                      const vaccine = masterVaccines.find((v: any) => v.id === vaccineId);
                      setSelectedVaccineToRegister(vaccine);
                    }}
                  />
                ) : (
                  <div className="box has-text-centered py-6">
                    <h1 className="title is-4">Bienvenido, {currentUser.nombre}</h1>
                    <p>Selecciona un integrante de tu familia para ver sus vacunas o añade uno nuevo.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Vista de Gestión Familiar */
            <div className="columns is-centered">
              <div className="column is-8">
                {editingPerson ? (
                  <PersonForm 
                    initialData={editingPerson} 
                    onAddPerson={handleUpdatePerson} 
                    onCancel={() => setEditingPerson(null)} 
                  />
                ) : (
                  <div className="box">
                    <h1 className="title is-4">Gestionar Grupo Familiar</h1>
                    <table className="table is-fullwidth is-striped">
                      <thead>
                        <tr>
                          <th>Nombre</th>
                          <th>RUT</th>
                          <th>Fecha Nac.</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {persons.map(p => (
                          <tr key={p.id}>
                            <td>{p.nombre} {p.apellidos}</td>
                            <td>{p.rut || 'N/A'}</td>
                            <td>{(() => {
                              const date = new Date(p.fechaNacimiento);
                              const userTimezoneOffset = date.getTimezoneOffset() * 60000;
                              return new Date(date.getTime() + userTimezoneOffset).toLocaleDateString();
                            })()}</td>
                            <td>
                              <button 
                                className="button is-small is-info"
                                onClick={() => setEditingPerson(p)}
                              >
                                Editar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Modal de Registro de Vacuna */}
      {selectedVaccineToRegister && selectedPerson && (
        <VaccineRecordForm 
          vaccine={selectedVaccineToRegister}
          person={selectedPerson}
          onSubmit={handleRegisterVaccine}
          onCancel={() => setSelectedVaccineToRegister(null)}
        />
      )}

      <footer className="footer mt-6">
        <div className="content has-text-centered">
          <p><strong>VacuChile</strong> &copy; 2026</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
