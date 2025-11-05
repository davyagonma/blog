const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const fixAdmin = async () => {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connecté à MongoDB');

    const email = 'admin@example.com';
    const newPassword = 'admin123';

    // Trouver l'admin existant
    const admin = await User.findOne({ email });
    
    if (!admin) {
      console.log('❌ Aucun admin trouvé. Exécutez d\'abord createAdmin.js');
      process.exit(1);
    }

    // Hasher le mot de passe une seule fois
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    // Mettre à jour directement dans la base de données sans passer par le pre-save hook
    await User.updateOne(
      { email },
      { $set: { password: hashedPassword } }
    );

    console.log('✅ Mot de passe de l\'admin réinitialisé!');
    console.log('\n📋 Informations de connexion:');
    console.log('   Email: admin@example.com');
    console.log('   Mot de passe: admin123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
};

fixAdmin();


