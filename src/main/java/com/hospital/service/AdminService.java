package com.hospital.service;

import com.hospital.pojo.*;
import org.springframework.web.multipart.MultipartFile;

public interface AdminService {
    void addOffice(Office office);

    void deleteOffice(int officeId);

    void updateOffice(Office office);

    void addRoom(Room room);

    void deleteRoom(int roomId);

    void updateRoom(Room room);

    void addDoctor(Doctor doctor, MultipartFile magic)throws Exception;

    void updateDoctor(Doctor doctor, MultipartFile magic)throws Exception;

    void deleteDoctor(int doctorId);

    void addWorktime(Workday worktime);

    void deleteWorktime(int worktimeId);

    void updateApply(Apply apply);

    ResultData getLog(Query query);
    
    void addMedicine(Medicine medicine);
    
    void updateMedicine(Medicine medicine);
    
    void deleteMedicine(int medicineId);
    
    void addProject(Project project);
    
    void updateProject(Project project);
    
    void deleteProject(int projectId);
}