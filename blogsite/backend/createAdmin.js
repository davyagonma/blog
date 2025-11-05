const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../../backend/models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connecté à MongoDB');

    // Données de l'admin
    const adminData = {
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123', // Mot de passe par défaut
      role: 'admin'
    };

    // Vérifier si l'admin existe déjà
    const existingAdmin = await User.findOne({
      $or: [
        { username: adminData.username },
        { email: adminData.email }
      ]
    });

    if (existingAdmin) {
      console.log('⚠️  Un utilisateur avec ce nom ou email existe déjà.');
      
      // Si c'est un utilisateur normal, le mettre à jour en admin
      if (existingAdmin.role !== 'admin') {
        existingAdmin.role = 'admin';
        existingAdmin.username = adminData.username;
        existingAdmin.email = adminData.email;
        
        // Mettre à jour le mot de passe (sera automatiquement hashé par le pre-save hook)
        existingAdmin.password = adminData.password;
        
        await existingAdmin.save();
        console.log('✅ Utilisateur mis à jour en administrateur');
      } else {
        console.log('✅ L\'utilisateur est déjà un administrateur');
      }
    } else {
      // Créer le compte admin (le password sera automatiquement hashé par le pre-save hook)
      const admin = new User({
        username: adminData.username,
        email: adminData.email,
        password: adminData.password,
        role: 'admin'
      });

      await admin.save();
      console.log('✅ Compte administrateur créé avec succès!');
    }

    console.log('\n📋 Informations de connexion:');
    console.log('   Email: admin@example.com');
    console.log('   Mot de passe: admin123\n');
    console.log('⚠️  Pensez à changer le mot de passe après la première connexion!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
};

createAdmin();

