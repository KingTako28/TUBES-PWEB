import React, { useState } from 'react';
import './EditProfile.css';

// Gambar default jika user belum punya foto
const DEFAULT_AVATAR = 'https://www.w3schools.com/howto/img_avatar.png';

const EditProfile = () => {
  // State untuk menyimpan URL foto yang akan ditampilkan (awalnya kosong)
  const [currentImage, setCurrentImage] = useState(null);
  
  // Fungsi untuk menangani saat user memilih file
  const handleImageChange = (event) => {
    const file = event.target.files[0]; // Mengambil file pertama

    if (file && file.type.startsWith('image/')) {
      // Membuat URL sementara untuk preview di browser
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentImage(reader.result); // Mengupdate state untuk preview
      };
      reader.readAsDataURL(file); // Membaca file
      
      console.log("File siap diunggah ke backend:", file);
      // Di sini kamu akan memanggil fungsi API backend untuk mengunggah 'file' tersebut
    } else {
      alert("Tolong pilih file gambar (JPG/PNG).");
    }
  };

  const handleSaveProfile = () => {
    // Di sini kamu akan mengirim data profil baru ke backend
    alert("Profil disimpan!");
  };

  return (
    <div className="edit-profile-container">
      <h2>Edit Profil Fotografer</h2>
      
      <div className="profile-edit-section">
        {/* Pratinjau Foto Profil Instan */}
        <div className="preview-image-container">
          <img 
            src={currentImage || DEFAULT_AVATAR} 
            alt="Profile Preview" 
            className="edit-profile-preview"
          />
        </div>

        {/* Tombol Input File (Kustom) */}
        <div className="upload-btn-wrapper">
          <button className="btn-upload">Pilih Foto Profil Baru</button>
          <input 
            type="file" 
            name="profileImage" 
            accept="image/*" 
            onChange={handleImageChange} 
          />
        </div>
        <p className="help-text">JPG, PNG. Max 2MB.</p>
      </div>

      {/* Form Nama/Keahlian (Opsional) */}
      <div className="form-group">
        <label>Nama Fotografer</label>
        <input type="text" placeholder="Masukkan nama kamu" className="dark-input" />
      </div>

      <button onClick={handleSaveProfile} className="btn-save-profile">Simpan Perubahan</button>
    </div>
  );
};

export default EditProfile;