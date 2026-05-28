package com.hospital.controller;

import com.hospital.pojo.*;
import com.hospital.pojo.StaticData;
import com.hospital.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;
import org.springframework.web.multipart.support.StandardMultipartHttpServletRequest;

import javax.servlet.http.HttpServletRequest;
import java.io.Console;
import java.time.LocalDateTime;
import java.util.Map;

@Controller
@RequestMapping("/doctor")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;
    @Autowired
    private WorkdayService workdayService;
    @Autowired
    private ApplyService applyService;
    @Autowired
    private RegistrationRecordService registrationRecordService;
    @Autowired
    private OfficeService officeService;
    @Autowired
    private RoomService roomService;
    @Autowired
    private UploadService upload;
    @Autowired
    private PatientService patientService;
    @Autowired
    private MedicineService medicineService;
    @Autowired
    private ProjectService projectService;

    // 医生主页面视图
    @GetMapping
    public String doctorIndex() {
        return "doctor/dashboard";
    }

    @GetMapping("/main")
    public String doctorMain() {
        return "doctor/index";
    }

    //查询医生信息
    @GetMapping("/profile")
    @ResponseBody
    public Response getDoctor() {
        try {
            //检查登录ID是否为空
            if (StaticData.loginId == null) {
                return Response.error("用户未登录或会话已过期");
            }
            
            //查询医生
            Doctor doctor = new Doctor();
            doctor.setId(StaticData.loginId);
            Query query = new Query();
            query.setQuery(doctor);
            query.setPage(1);
            query.setSize(1);
            //返回结果
            return Response.success(doctorService.getDoctor(query));
        } catch (Exception e) {
            return Response.error("查询医生失败: " + e.getMessage());
        }
    }

    //修改医生信息
    @PutMapping(value = "/update", consumes = {"multipart/form-data"})
    @ResponseBody
    public Response updateDoctor(@RequestParam(required = false) String name,
                                 @RequestParam(required = false) String gender,
                                 @RequestParam(required = false) String age,
                                 @RequestParam(required = false) String officeId,
                                 @RequestParam(required = false) String roomId,
                                 @RequestParam(required = false) String career,
                                 @RequestParam(required = false) String description,
                                 @RequestParam(required = false, name = "magic") MultipartFile magic) {
        System.out.println("Entering updateDoctor method");
        try {
            Doctor doctor = new Doctor();
            doctor.setId(StaticData.loginId);
            System.out.println("Doctor ID: " + StaticData.loginId);
            
            System.out.println("Received parameters:");
            System.out.println("Name: " + name);
            System.out.println("Gender: " + gender);
            System.out.println("Age: " + age);
            System.out.println("Office ID: " + officeId);
            System.out.println("Room ID: " + roomId);
            System.out.println("Career: " + career);
            System.out.println("Description: " + description);
            
            // 检查必填字段
            if (name == null || name.trim().isEmpty()) {
                System.out.println("Name is null or empty");
                return Response.error("医生姓名不能为空");
            }
            doctor.setName(name.trim());
            
            if (gender == null || gender.trim().isEmpty()) {
                System.out.println("Gender is null or empty");
                return Response.error("医生性别不能为空");
            }
            doctor.setGender(Integer.parseInt(gender.trim()));
            
            if (age == null || age.trim().isEmpty()) {
                System.out.println("Age is null or empty");
                return Response.error("医生年龄不能为空");
            }
            doctor.setAge(Integer.parseInt(age.trim()));
            
            if (officeId == null || officeId.trim().isEmpty()) {
                System.out.println("Office ID is null or empty");
                return Response.error("科室不能为空");
            }
            doctor.setOfficeId(Integer.parseInt(officeId.trim()));
            
            if (roomId == null || roomId.trim().isEmpty()) {
                System.out.println("Room ID is null or empty");
                return Response.error("诊室不能为空");
            }
            doctor.setRoomId(Integer.parseInt(roomId.trim()));
            
            if (career == null || career.trim().isEmpty()) {
                System.out.println("Career is null or empty");
                return Response.error("职称不能为空");
            }
            doctor.setCareer(Integer.parseInt(career.trim()));
            
            // description字段可以为空，但需要设置默认值
            if (description != null) {
                doctor.setDescription(description.trim());
            } else {
                doctor.setDescription(""); // 设置默认空字符串
            }
            
            // 处理文件上传
            if (magic != null && !magic.isEmpty()) {
                System.out.println("Processing magic file upload, size: " + magic.getSize());
                doctor.setMagic(upload.upload(magic));
            }
            
            System.out.println("Calling doctorService.updateDoctor");
            doctorService.updateDoctor(doctor);
            System.out.println("Doctor update completed successfully");
            return Response.success();
        } catch (NumberFormatException e) {
            System.err.println("NumberFormatException in updateDoctor: " + e.getMessage());
            e.printStackTrace();
            return Response.error("参数格式错误: " + e.getMessage());
        } catch (IllegalArgumentException e) {
            System.err.println("IllegalArgumentException in updateDoctor: " + e.getMessage());
            e.printStackTrace();
            return Response.error(e.getMessage());
        } catch (Exception e) {
            System.err.println("Exception in updateDoctor: " + e.getMessage());
            e.printStackTrace();
            return Response.error("修改医生信息失败: " + e.getMessage());
        }
    }

    //查询工作日表
    @GetMapping("/workday")
    @ResponseBody
    public Response getWorkday(@DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime begin,
                               @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime end,
                               @RequestParam(defaultValue = "1") Integer page,
                               @RequestParam(defaultValue = "10") Integer size) {
        try {
            Workday workday = new Workday();
            workday.setDoctorId(StaticData.loginId);
            Query query = new Query();
            query.setPage(page);
            query.setSize(size);
            query.setQuery(workday);
            query.setBegin(begin);
            query.setEnd(end);
            return Response.success(workdayService.getWorktime(query));
        } catch (Exception e) {
            return Response.error("查询工作日表失败: " + e.getMessage());
        }
    }

    //查询申请表
    @GetMapping("/apply")
    @ResponseBody
    public Response getApply(
                             @RequestParam(defaultValue = "1") Integer page,
                             @RequestParam(defaultValue = "10") Integer size) {
        try {
            Apply apply = new Apply();
            apply.setDoctorId(StaticData.loginId);
            Query query = new Query();
            query.setQuery(apply);
            query.setPage(page);
            query.setSize(size);
            query.setQuery(apply);
            return Response.success(applyService.getApply(query));
        } catch (Exception e) {
            return Response.error("查询申请表失败: " + e.getMessage());
        }
    }

    //新增请假申请
    @PostMapping("/apply")
    @ResponseBody
    public Response leaveApply(@RequestBody Apply apply) {
        try {
            apply.setDoctorId(StaticData.loginId);
            workdayService.leaveApply(apply);
            return Response.success();
        } catch (Exception e) {
            return Response.error("提交请假申请失败: " + e.getMessage());
        }
    }

    //修改工作日表
    @PutMapping("/workday")
    @ResponseBody
    public Response updateWorkday(@RequestBody Apply apply) {
        try {
            workdayService.leaveApply(apply);
            return Response.success();
        } catch (Exception e) {
            return Response.error("修改工作日表失败: " + e.getMessage());
        }
    }

    //查寻挂号记录
    @GetMapping("/record")
    @ResponseBody
    public Response getRecord(Integer workdayId,
                              String name,
                              @RequestParam(defaultValue = "1") Integer page,
                              @RequestParam(defaultValue = "10") Integer size) {
        try {
            RegistrationRecord record = new RegistrationRecord();
            record.setDoctorId(StaticData.loginId);
            record.setWorkdayId(workdayId);
            record.setPatientName(name);
            record.setState(1);
            Query query = new Query();
            query.setPage(page);
            query.setSize(size);
            query.setQuery(record);
            return Response.success(registrationRecordService.getRecord(query));
        } catch (Exception e) {
            return Response.error("查询挂号记录失败: " + e.getMessage());
        }
    }

    @GetMapping("/offices")
    @ResponseBody
    public Response getOffices(@RequestParam(defaultValue = "1") Integer page,
                               @RequestParam(defaultValue = "10") Integer size) {
        try {
            Query query = new Query();
            query.setPage(page);
            query.setSize(size);
            return Response.success(officeService.getOffice(query));
        } catch (Exception e) {
            return Response.error("查询科室失败: " + e.getMessage());
        }
    }

    @GetMapping("/rooms")
    @ResponseBody
    public Response getRooms(@RequestParam(defaultValue = "1") Integer page,
                             @RequestParam(defaultValue = "10") Integer size) {
        try {
            Query query = new Query();
            query.setPage(page);
            query.setSize(size);
            return Response.success(roomService.getRoom(query));
        } catch (Exception e) {
            return Response.error("查询科室失败: " + e.getMessage());
        }
    }

    @GetMapping("/patient")
    @ResponseBody
    public Response getPatient(@RequestParam("patientId")int patientId){
        try {
            Patient patient = new Patient();
            patient.setId(patientId);
            Query query = new Query();
            query.setQuery(patient);
            query.setPage(1);
            query.setSize(10);
            return Response.success(patientService.getPatient(query));
        } catch (Exception e) {
            return Response.error("查询病人信息失败: " + e.getMessage());
        }
    }

    @PutMapping("/diagnosis")
    @ResponseBody
    public Response diagnosis(@RequestParam(value = "recordId")int recordId,
                              @RequestParam(value = "medicine", required = false)String medicine,
                              @RequestParam(value = "project", required = false)String  project){
        try {
            registrationRecordService.diagnosis(recordId,medicine,project);
            return Response.success();
        } catch (Exception e) {
            return Response.error("查询病人信息失败: " + e.getMessage());
        }
    }

    @PutMapping("/accomplish")
    @ResponseBody
    public Response accomplish(@RequestBody Map<String, Object> payload){
        try {
            // 修复布尔值解析问题
            Object successObj = payload.get("success");
            boolean success = false;
            
            // 正确解析布尔值
            if (successObj instanceof Boolean) {
                success = (Boolean) successObj;
            } else if (successObj instanceof String) {
                success = Boolean.parseBoolean((String) successObj);
            }
            
            int recordId = Integer.parseInt(String.valueOf(payload.get("recordId")));
            System.out.println(success);
            System.out.println(recordId);
            if (success) {
                registrationRecordService.setState(recordId,2);
                return Response.success();
            }else {
                return Response.error("完成诊断失败");
            }
        } catch (Exception e) {
            return Response.error("完成诊断失败: " + e.getMessage());
        }
    }

    //项目查询
    @GetMapping("/project")
    public @ResponseBody Response getProject(String projectName,
                                             @RequestParam(defaultValue = "1") int page,
                                             @RequestParam(defaultValue = "1000") int size) {
        try {
            Project project = new Project();
            if (projectName != null && !projectName.isEmpty()) {
                project.setProjectName(projectName);
            }
            Query query = new Query();
            query.setQuery(project);
            query.setPage(page);
            query.setSize(size);
            return Response.success(projectService.select(query));
        } catch (Exception e) {
            return Response.error("查询项目失败: " + e.getMessage());
        }
    }

    //药品查询
    @GetMapping("/medicine")
    public @ResponseBody Response getMedicine(String medicineName,
                                              @RequestParam(defaultValue = "1") int page,
                                              @RequestParam(defaultValue = "1000") int size){
        try {
            Medicine medicine = new Medicine();
            if (medicineName != null && !medicineName.isEmpty()) {
                medicine.setMedicineName(medicineName);
            }
            Query query = new Query();
            query.setQuery(medicine);
            query.setPage(page);
            query.setSize(size);
            return Response.success(medicineService.select(query));
        } catch (Exception e) {
            return Response.error("查询药品失败: " + e.getMessage());
        }
    }
}