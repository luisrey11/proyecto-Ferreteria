import { useEffect, useState } from 'react';
import {
  listarUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from '../services/usuarioService';

const ROLES_DISPONIBLES = ['CLIENTE', 'VENDEDOR', 'ADMINISTRADOR'];

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    rol: 'CLIENTE',
  });

  const cargarUsuarios = async () => {
    try {
      setError('');
      const data = await listarUsuarios();
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setMensaje('');
      await crearUsuario(form);
      setForm({ nombre: '', email: '', password: '', rol: 'CLIENTE' });
      setMensaje('Usuario creado correctamente.');
      await cargarUsuarios();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCambiarRol = async (usuario, nuevoRol) => {
    try {
      setError('');
      setMensaje('');
      await actualizarUsuario(usuario.id, {
        nombre: usuario.nombre,
        email: usuario.email,
        rol: nuevoRol,
      });
      setMensaje(`Rol actualizado para ${usuario.nombre}.`);
      await cargarUsuarios();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEliminar = async (id) => {
    try {
      setError('');
      setMensaje('');
      await eliminarUsuario(id);
      setMensaje('Usuario eliminado correctamente.');
      await cargarUsuarios();
    } catch (err) {
      setError(err.message);
    }
  };

  const normalizarRolSelect = (rol) => {
    const upper = (rol || 'CLIENTE').toUpperCase();
    if (upper === 'ADMIN') return 'ADMINISTRADOR';
    if (ROLES_DISPONIBLES.includes(upper)) return upper;
    return 'CLIENTE';
  };

  return (
    <div className="container py-4 usuarios-page">
      <style>{`
        .usuarios-page {
          color: #111827;
          background-color: #ffffff;
          border-radius: 8px;
        }
        .usuarios-page input,
        .usuarios-page select {
          background-color: #ffffff !important;
          color: #111827 !important;
          border: 1px solid #ced4da !important;
        }
        .usuarios-page input::placeholder {
          color: #6c757d !important;
          opacity: 1;
        }
      `}</style>

      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
        <h2 className="fw-bold text-dark m-0">Gestión de Usuarios</h2>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={cargarUsuarios}
        >
          Actualizar lista
        </button>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {mensaje && (
        <div className="alert alert-success" role="alert">
          {mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm bg-light">
        <div className="row g-2 align-items-end">
          <div className="col-md-3">
            <label className="form-label fw-semibold text-dark small mb-1">Nombre</label>
            <input
              type="text"
              className="form-control"
              placeholder="Nombre completo"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              autoComplete="off"
              required
            />
          </div>

          <div className="col-md-3">
            <label className="form-label fw-semibold text-dark small mb-1">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              placeholder="correo@ejemplo.cl"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="off"
              required
            />
          </div>

          <div className="col-md-2">
            <label className="form-label fw-semibold text-dark small mb-1">Contraseña</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="col-md-2">
            <label className="form-label fw-semibold text-dark small mb-1">Rol</label>
            <select
              className="form-select"
              value={form.rol}
              onChange={(e) => setForm({ ...form, rol: e.target.value })}
            >
              {ROLES_DISPONIBLES.map((rolItem) => (
                <option key={rolItem} value={rolItem}>
                  {rolItem}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2 d-grid">
            <button type="submit" className="btn btn-primary fw-semibold">
              Crear Usuario
            </button>
          </div>
        </div>
      </form>

      <div className="table-responsive shadow-sm">
        <table className="table table-striped table-hover align-middle mb-0">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo electrónico</th>
              <th>Rol</th>
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-muted py-4">
                  No hay usuarios registrados.
                </td>
              </tr>
            ) : (
              usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td className="fw-medium">{u.nombre}</td>
                  <td>{u.email}</td>
                  <td style={{ minWidth: '170px' }}>
                    <select
                      className="form-select form-select-sm"
                      value={normalizarRolSelect(u.rol)}
                      onChange={(e) => handleCambiarRol(u, e.target.value)}
                    >
                      {ROLES_DISPONIBLES.map((rolItem) => (
                        <option key={rolItem} value={rolItem}>
                          {rolItem}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleEliminar(u.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}