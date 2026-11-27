const Pull = require('../models/Pull');

// 1. CREATE - Tambah data hasil gacha baru
const createPull = async (req, res) => {
  try {
    const newPull = await Pull.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Data gacha berhasil ditambahkan',
      data: newPull,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Gagal menambahkan data gacha',
      error: error.message,
    });
  }
};

// 2. READ ALL + QUERY FILTER - Ambil semua data (bisa filter ?game=, ?rarity=, ?search=)
const getAllPulls = async (req, res) => {
  try {
    const { game, rarity, search } = req.query;
    const filter = {};

    if (game) {
      filter.namaGame = { $regex: game, $options: 'i' };
    }
    if (rarity) {
      filter.rarity = Number(rarity);
    }
    if (search) {
      filter.namaKarakter = { $regex: search, $options: 'i' };
    }

    const pulls = await Pull.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      total: pulls.length,
      data: pulls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data',
      error: error.message,
    });
  }
};

// 3. READ ONE - Ambil satu data berdasarkan ID (/:id)
const getPullById = async (req, res) => {
  try {
    const pull = await Pull.findById(req.params.id);
    if (!pull) {
      return res.status(404).json({
        success: false,
        message: 'Data gacha tidak ditemukan',
      });
    }
    res.status(200).json({
      success: true,
      data: pull,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Format ID tidak valid',
      error: error.message,
    });
  }
};

// 4. UPDATE - Ubah data berdasarkan ID (/:id)
const updatePull = async (req, res) => {
  try {
    const updatedPull = await Pull.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedPull) {
      return res.status(404).json({
        success: false,
        message: 'Data gacha tidak ditemukan',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Data gacha berhasil diperbarui',
      data: updatedPull,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Gagal memperbarui data gacha',
      error: error.message,
    });
  }
};

// 5. DELETE - Hapus data berdasarkan ID (/:id)
const deletePull = async (req, res) => {
  try {
    const deletedPull = await Pull.findByIdAndDelete(req.params.id);
    if (!deletedPull) {
      return res.status(404).json({
        success: false,
        message: 'Data gacha tidak ditemukan',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Data gacha berhasil dihapus',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Gagal menghapus data gacha',
      error: error.message,
    });
  }
};

module.exports = {
  createPull,
  getAllPulls,
  getPullById,
  updatePull,
  deletePull,
};