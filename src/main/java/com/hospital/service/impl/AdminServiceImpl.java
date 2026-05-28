package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.AdminMapper;
import com.hospital.mapper.ApplyMapper;
import com.hospital.mapper.DoctorMapper;
import com.hospital.mapper.OfficeMapper;
import com.hospital.mapper.RegistrationRecordMapper;
import com.hospital.mapper.RoomMapper;
import com.hospital.mapper.WorkdayMapper;
import com.hospital.pojo.AdminLog;
import com.hospital.pojo.Apply;
import com.hospital.pojo.Doctor;
import com.hospital.pojo.Medicine;
import com.hospital.pojo.Office;
import com.hospital.pojo.Project;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.pojo.Room;
import com.hospital.pojo.StaticData;
import com.hospital.pojo.Workday;
import com.hospital.service.AdminService;
import com.hospital.service.MedicineService;
import com.hospital.service.ProjectService;
import com.hospital.service.UploadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional(rollbackFor = Exception.class)
public class AdminServiceImpl implements AdminService {
    @Autowired
    private AdminMapper adminMapper;
    @Autowired
    private OfficeMapper officeMapper;
    @Autowired
    private RoomMapper roomMapper;
    @Autowired
    private DoctorMapper doctorMapper;
    @Autowired
    private WorkdayMapper workdayMapper;
    @Autowired
    private ApplyMapper applyMapper;
    @Autowired
    private RegistrationRecordMapper registrationRecordMapper;
    @Autowired
    private UploadService uploadService;
    @Autowired
    private MedicineService medicineService;
    @Autowired
    private ProjectService projectService;

    @Override
    public void addOffice(Office office) {
        office.setCreateTime(LocalDateTime.now());
        office.setUpdateTime(LocalDateTime.now());
        officeMapper.addOffice(office);
        logOperation("1o","新增科室: " + office.getOfficeName());
    }

    @Override
    public void deleteOffice(int officeId) {
        doctorMapper.setOfficeId(officeId);
        officeMapper.deleteOffice(officeId);
        logOperation("0o","删除科室 ID: " + officeId);
    }

    @Override
    public void updateOffice(Office office) {
        office.setUpdateTime(LocalDateTime.now());
        officeMapper.updateOffice(office);
        logOperation("2o","更新科室 ID: " + office.getId());
    }

    @Override
    public void addRoom(Room room) {
        room.setCreateTime(LocalDateTime.now());
        room.setUpdateTime(LocalDateTime.now());
        roomMapper.addRoom(room);
        logOperation("1r","新增诊室: " + room.getRoomName());
    }

    @Override
    public void deleteRoom(int roomId) {
        doctorMapper.setRoomId(roomId);
        roomMapper.deleteRoom(roomId);
        logOperation("0r","删除诊室 ID: " + roomId);
    }

    @Override
    public void updateRoom(Room room) {
        room.setUpdateTime(LocalDateTime.now());
        roomMapper.updateRoom(room);
        logOperation("2r","更新诊室 ID: " + room.getId());
    }

    @Override
    public void addDoctor(Doctor doctor, MultipartFile magic) throws Exception{
        System.out.println("Adding doctor: " + doctor.getName());
        if (magic != null && !magic.isEmpty()) {
            System.out.println("Uploading magic file: " + magic.getOriginalFilename());
            doctor.setMagic(uploadService.upload(magic));
            System.out.println("Magic file uploaded: " + doctor.getMagic());
        }
        doctor.setCreateTime(LocalDateTime.now());
        doctor.setUpdateTime(LocalDateTime.now());
        System.out.println("Inserting doctor into database");
        doctorMapper.insert(doctor);
        System.out.println("Doctor inserted successfully");
        logOperation("1d","新增医生: " + doctor.getName());
    }

    @Override
    public void updateDoctor(Doctor doctor, MultipartFile magic)throws Exception {
        System.out.println("Admin updating doctor: " + doctor.getId());
        System.out.println("Name: " + doctor.getName());
        System.out.println("Gender: " + doctor.getGender());
        System.out.println("Age: " + doctor.getAge());
        System.out.println("Office ID: " + doctor.getOfficeId());
        System.out.println("Room ID: " + doctor.getRoomId());
        System.out.println("Career: " + doctor.getCareer());
        System.out.println("Description: " + doctor.getDescription());
        
        if (magic != null && !magic.isEmpty()) {
            doctor.setMagic(uploadService.upload(magic));
        }
        doctor.setUpdateTime(LocalDateTime.now());
        System.out.println("Update time: " + doctor.getUpdateTime());
        doctorMapper.updateDoctor(doctor);
        System.out.println("Doctor update completed by admin");
        logOperation("2d","更新医生 ID: " + doctor.getId());
    }

    @Override
    public void deleteDoctor(int doctorId) {
        workdayMapper.deleteByDoctorId(doctorId);
        registrationRecordMapper.delectByDoctorId(doctorId);
        doctorMapper.delete(doctorId);
        logOperation("0d","删除医生 ID: " + doctorId);
    }

    @Override
    public void addWorktime(Workday workday) {
        workday.setCreateTime(LocalDateTime.now());
        workday.setUpdateTime(LocalDateTime.now());
        workdayMapper.insert(workday);
        // 记录日志时医生ID可能为null，因为是从医生名称查询ID插入的
        logOperation("1w","新增医生排班: 医生名称 " + workday.getDoctorName());
    }

    @Override
    public void deleteWorktime(int worktimeId) {
        registrationRecordMapper.delectByWorktimeId(worktimeId);
        workdayMapper.delete(worktimeId);
        logOperation("0w","删除排班 ID: " + worktimeId);
    }

    @Override
    public void updateApply(Apply apply) {
        apply.setUpdateTime(LocalDateTime.now());
        applyMapper.updateApply(apply);
        logOperation("2w","更新申请 ID: " + apply.getId() + " 状态: " + apply.getState());
    }

    @Override
    public ResultData getLog(Query query) {
        PageHelper.startPage(query.getPage(), query.getSize());
        List<AdminLog> logs = adminMapper.getLog((Integer) query.getQuery());
        Page<AdminLog> list = (Page<AdminLog>) logs;
        // 简化实现，实际应该进行分页处理
        return new ResultData(list.getTotal(), 8, list.getResult());
    }

    private void logOperation(String operation,String detail) {
        AdminLog log = new AdminLog();
        log.setAdminId(StaticData.loginId);
        log.setOperation(operation);
        log.setDetail(detail);
        log.setOperationTime(LocalDateTime.now());
        adminMapper.log(log);
    }
    
    public void addMedicine(Medicine medicine) {
        medicineService.insert(medicine);
        logOperation("1m","新增药品: " + medicine.getMedicineName());
    }
    
    public void updateMedicine(Medicine medicine) {
        medicineService.update(medicine);
        logOperation("2m","更新药品 ID: " + medicine.getId());
    }
    
    public void deleteMedicine(int medicineId) {
        medicineService.delete(medicineId);
        logOperation("0m","删除药品 ID: " + medicineId);
    }
    
    public void addProject(Project project) {
        projectService.insert(project);
        logOperation("1p","新增项目: " + project.getProjectName());
    }
    
    public void updateProject(Project project) {
        projectService.update(project);
        logOperation("2p","更新项目 ID: " + project.getId());
    }
    
    public void deleteProject(int projectId) {
        projectService.delete(projectId);
        logOperation("0p","删除项目 ID: " + projectId);
    }
}