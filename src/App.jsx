import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2'; 

function App() {
  const [students, setStudents] = useState(() => {
    const savedData = localStorage.getItem('students');
    return savedData ? JSON.parse(savedData) : [
      { id: 1, firstName: 'Phoeun', lastName: 'Sophea', email: 'sophea168@gmail.com' },
      { id: 2, firstName: 'Vichet', lastName: 'Sonita', email: 'sonia543@gmail.com' },
      
    ];
  });

  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '' });
  const [viewData, setViewData] = useState(null); 
  const [isEditing, setIsEditing] = useState(false); 
  const [showForm, setShowForm] = useState(false); 

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setStudents(students.map(s => s.id === formData.id ? formData : s));
      Swal.fire({
        title: 'Updated!',
        text: 'ព័ត៌មានសិស្សត្រូវបានកែប្រែដោយជោគជ័យ។',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false
      });
    } else {
      setStudents([...students, { ...formData, id: Date.now() }]);
      Swal.fire({
        title: 'Added!',
        text: 'បានបញ្ចូលសិស្សថ្មីដោយជោគជ័យ។',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false
      });
    }
    resetForm();
  };

  
  const handleDelete = (id) => {
    Swal.fire({
      title: 'តើអ្នកប្រាកដទេ?',
      text: "ទិន្នន័យនេះនឹងត្រូវលុបចេញរហូត!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'បាទ/ចាស លុបវា!',
      cancelButtonText: 'បោះបង់'
    }).then((result) => {
      if (result.isConfirmed) {
        setStudents(students.filter(s => s.id !== id));
        if (viewData?.id === id) setViewData(null);
        Swal.fire({
          title: 'Deleted!',
          text: 'ទិន្នន័យត្រូវបានលុប។',
          icon: 'success',
          timer: 1000,
          showConfirmButton: false
        });
      }
    });
  };

  const handleEdit = (student) => {
    setFormData(student);
    setIsEditing(true);
    setShowForm(true);
    setViewData(null); 
  };

  const handleView = (student) => {
    setViewData(student);
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({ firstName: '', lastName: '', email: '' });
    setIsEditing(false);
    setShowForm(false);
  };

  return (
    <div className="min-vh-100 bg-light pb-5">
      <nav className="navbar navbar-dark bg-primary shadow py-3 mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold fs-3 text-white">Student Management System</span>
          <button className="btn btn-light fw-bold px-4 rounded-pill shadow-sm text-primary" 
                  onClick={() => { setIsEditing(false); setShowForm(true); setViewData(null); }}>
            + Add Student
          </button>
        </div>
      </nav>

      <div className="container">
        
        {viewData && (
          <div className="card shadow border-0 mb-4 rounded-4 overflow-hidden animate__animated animate__fadeIn">
            <div className="card-header bg-primary text-white py-3 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">Student Details</h5>
              <button className="btn-close btn-close-white" onClick={() => setViewData(null)}></button>
            </div>
            <div className="card-body bg-white p-4">
              <div className="row text-center">
                <div className="col-md-4 border-end">
                  <p className="text-muted small fw-bold">FIRST NAME</p>
                  <h5 className="fw-bold">{viewData.firstName}</h5>
                </div>
                <div className="col-md-4 border-end">
                  <p className="text-muted small fw-bold">LAST NAME</p>
                  <h5 className="fw-bold">{viewData.lastName}</h5>
                </div>
                <div className="col-md-4">
                  <p className="text-muted small fw-bold">EMAIL ADDRESS</p>
                  <h5 className="text-primary fw-bold">{viewData.email}</h5>
                </div>
              </div>
            </div>
          </div>
        )}

        
        {showForm && (
          <div className="card shadow border-0 mb-4 rounded-4 p-4 bg-white">
            <h4 className={`fw-bold mb-4 ${isEditing ? 'text-warning' : 'text-success'}`}>
              {isEditing ? "Update Student" : "Register New Student"}
            </h4>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-bold text-secondary small">First Name</label>
                  <input type="text" className="form-control" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-bold text-secondary small">Last Name</label>
                  <input type="text" className="form-control" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-bold text-secondary small">Email Address</label>
                  <input type="email" className="form-control" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="col-12 mt-4 d-flex gap-2">
                  <button type="submit" className={`btn px-5 fw-bold ${isEditing ? 'btn-warning text-white' : 'btn-success'}`}>
                    {isEditing ? "Update Now" : "Save Student"}
                  </button>
                  <button type="button" className="btn btn-outline-secondary px-4" onClick={resetForm}>Cancel</button>
                </div>
              </div>
            </form>
          </div>
        )}

        <div className="card border-0 shadow rounded-4 overflow-hidden">
          <div className="card-body p-0">
            <table className="table table-hover mb-0 align-middle">
              <thead className="bg-dark text-white text-center">
                <tr>
                  <th className="py-3 small">#</th>
                  <th className="py-3 small text-start">First Name</th>
                  <th className="py-3 small text-start">Last Name</th>
                  <th className="py-3 small text-start">Email Address</th>
                  <th className="py-3 small">Actions</th>
                </tr>
              </thead>
              <tbody className="text-center">
                {students.map((user, index) => (
                  <tr key={user.id}>
                    <td className="fw-bold text-muted">{index + 1}</td>
                    <td className="text-start">{user.firstName}</td>
                    <td className="text-start">{user.lastName}</td>
                    <td className="text-start text-primary">{user.email}</td>
                    <td className="py-3">
                      <div className="btn-group shadow-sm">
                        <button className="btn btn-primary btn-sm px-3" onClick={() => handleView(user)}>View</button>
                        <button className="btn btn-warning btn-sm px-3 text-white" onClick={() => handleEdit(user)}>Edit</button>
                        <button className="btn btn-danger btn-sm px-3" onClick={() => handleDelete(user.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;