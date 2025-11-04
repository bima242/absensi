const { Router } = require('express');
const router = Router();
const { attendanceModel } = require('../models'); // pastikan path sesuai struktur proyek
const { sequelize } = require('../models');       // untuk sequelize.fn & sequelize.col

// jika ingin pakai data seeder sebagai fallback
let { userlist, attendancelist } = require('../seeder/20251104065308-sampleusers');

/** create main controller object */
let attendanceController = {};

/** Get all attendance data */
attendanceController.getAllAttendance = async (req, res) => {
  try {
    let attendance = await attendanceModel.findAll();

    return res.json({
      success: true,
      data: attendance,
      message: `All attendance records have been loaded`
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/** Add new attendance record */
attendanceController.addNewAttendance = async (req, res) => {
  try {
    const { date, time, status } = req.body;

    if (!date || !time || !status) {
      return res.status(400).json({
        success: false,
        message: 'Date, time, and status are required'
      });
    }

    await attendanceModel.create({ date, time, status });

    return res.json({
      success: true,
      message: `New attendance record has been added`
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/** Get attendance analytics (group by status) */
attendanceController.getAttendanceAnalytics = async (req, res) => {
  try {
    let analytics = await attendanceModel.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('status')), 'count']
      ],
      group: ['status']
    });

    return res.json({
      success: true,
      data: analytics,
      message: `Attendance analytics data has been loaded`
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/** Router setup */
router.get('/', attendanceController.getAllAttendance);
router.post('/', attendanceController.addNewAttendance);
router.get('/analytics', attendanceController.getAttendanceAnalytics);

/** Export router */
module.exports = router;
