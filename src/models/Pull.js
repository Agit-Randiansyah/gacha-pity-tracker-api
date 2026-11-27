const mongoose = require('mongoose');

const pullSchema = new mongoose.Schema(
  {
    namaGame: {
      type: String,
      required: [true, 'Nama game wajib diisi'],
      trim: true,
    },
    namaKarakter: {
      type: String,
      required: [true, 'Nama karakter/item wajib diisi'],
      trim: true,
    },
    rarity: {
      type: Number,
      required: [true, 'Rarity wajib diisi (contoh: 4 atau 5)'],
      enum: [3, 4, 5],
    },
    jumlahPity: {
      type: Number,
      required: [true, 'Jumlah pity saat dapat wajib diisi'],
      min: 1,
    },
    statusBanner: {
      type: String,
      enum: ['Win 50/50', 'Lose 50/50', 'Guaranteed'],
      default: 'Win 50/50',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pull', pullSchema);