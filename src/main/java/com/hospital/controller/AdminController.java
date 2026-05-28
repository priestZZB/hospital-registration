package com.hospital.controller;

import com.hospital.pojo.*;
import com.hospital.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import javax.servlet.http.HttpServletRequest;

@Controller
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private DoctorService doctorService;
    @Autowired
    private OfficeService officeService;
    @Autowired
    private RoomService roomService;
    @Autowired
    private WorkdayService workdayService;
    @Autowired
    private ApplyService applyService;
    @Autowired
    private PatientService patientService;
    @Autowired
    private AdminService adminService;
    @Autowired
    private ProjectService projectService;
    @Autowired
    private MedicineService medicineService;

    // 管理员主页面
    @GetMapping("/main")
    public String main() {
        return "admin/index";
    }

    // 管理员仪表板页面
    @GetMapping("/dashboard")
    public String adminDashboard() {
        return "admin/dashboard";
    }

    //查询科室
    @GetMapping("/office")
    public @ResponseBody Response getOffice(String officeName,
                                            @RequestParam(defaultValue = "1") Integer page,
                                            @RequestParam(defaultValue = "10") Integer size) {
        try {
            Query query = new Query();
            query.setQuery(officeName);
            query.setPage(page);
            query.setSize(size);
            return Response.success(officeService.getOffice(query));
        } catch (Exception e) {
            return Response.error("查询科室失败: " + e.getMessage());
        }
    }

    //增加科室
    @PostMapping("/office")
    public @ResponseBody Response addOffice(@RequestBody Office office) {
        try {
            adminService.addOffice(office);
            return Response.success();
        } catch (Exception e) {
            return Response.error("增加科室失败: " + e.getMessage());
        }
    }

    //删除科室
    @DeleteMapping("/office/{officeId}")
    public @ResponseBody Response deleteOffice(@PathVariable int officeId) {
        try {
            adminService.deleteOffice(officeId);
            return Response.success();
        } catch (Exception e) {
            return Response.error("删除科室失败: " + e.getMessage());
        }
    }

    //修改科室
    @PutMapping("/office")
    public @ResponseBody Response updateOffice(@RequestBody Office office) {
        try {
            adminService.updateOffice(office);
            return Response.success();
        } catch (Exception e) {
            return Response.error("修改科室失败: " + e.getMessage());
        }
    }

    //查询诊室
    @GetMapping("/room")
    public @ResponseBody Response getRoom(String roomName,
                                          Integer officeId,
                                          @RequestParam(defaultValue = "1") Integer page,
                                          @RequestParam(defaultValue = "10") Integer size) {
        try {
            Room room = new Room();
            room.setRoomName(roomName);
            room.setOfficeId(officeId != null ? String.valueOf(officeId) : null);
            Query query = new Query();
            query.setQuery(room);
            query.setPage(page);
            query.setSize(size);
            return Response.success(roomService.getRoom(query));
        } catch (Exception e) {
            return Response.error("查询诊室失败: " + e.getMessage());
        }
    }

    //增加诊室
    @PostMapping("/room")
    public @ResponseBody Response addRoom(@RequestBody Room room) {
        try {
            adminService.addRoom(room);
            return Response.success();
        } catch (Exception e) {
            return Response.error("增加诊室失败: " + e.getMessage());
        }
    }

    //删除诊室
    @DeleteMapping("/room/{roomId}")
    public @ResponseBody Response deleteRoom(@PathVariable int roomId) {
        try {
            adminService.deleteRoom(roomId);
            return Response.success();
        } catch (Exception e) {
            return Response.error("删除诊室失败: " + e.getMessage());
        }
    }

    //修改诊室
    @PutMapping("/room")
    public @ResponseBody Response updateRoom(@RequestBody Room room) {
        try {
            adminService.updateRoom(room);
            return Response.success();
        } catch (Exception e) {
            return Response.error("修改诊室失败: " + e.getMessage());
        }
    }

    //查询医生
    @GetMapping("/doctor")
    public @ResponseBody Response getDoctor(String doctorName,
                                            @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime begin,
                                            @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime end,
                                            @RequestParam(defaultValue = "1") Integer page,
                                            @RequestParam(defaultValue = "10") Integer size) {
        try {
            Doctor doctor = new Doctor();
            doctor.setName(doctorName);
            Query query = new Query();
            query.setQuery(doctor);
            query.setPage(page);
            query.setSize(size);
            query.setBegin(begin);
            query.setEnd(end);
            return Response.success(doctorService.getDoctor(query));
        } catch (Exception e) {
            return Response.error("查询医生失败: " + e.getMessage());
        }
    }

    //增加医生
    @PostMapping(value = "/doctor", consumes = {"multipart/form-data"})
    public @ResponseBody Response addDoctor(HttpServletRequest request,
                                            @RequestParam(required = false, name="magic") MultipartFile magic) {
        try {
            System.out.println("=== New Doctor Registration Request ===");
            
            String account = request.getParameter("account");
            String password = request.getParameter("password");
            String name = request.getParameter("name");
            String gender = request.getParameter("gender");
            String age = request.getParameter("age");
            String officeId = request.getParameter("officeId");
            String roomId = request.getParameter("roomId");
            String career = request.getParameter("career");
            String description = request.getParameter("description");
            
            System.out.println("Received parameters:");
            System.out.println("account: '" + account + "'");
            System.out.println("password: '" + password + "'");
            System.out.println("name: '" + name + "'");
            System.out.println("gender: '" + gender + "'");
            System.out.println("age: '" + age + "'");
            System.out.println("officeId: '" + officeId + "'");
            System.out.println("roomId: '" + roomId + "'");
            System.out.println("career: '" + career + "'");
            System.out.println("description: '" + description + "'");
            System.out.println("magic file present: " + (magic != null && !magic.isEmpty()));
            if (magic != null && !magic.isEmpty()) {
                System.out.println("magic file name: " + magic.getOriginalFilename());
                System.out.println("magic file size: " + magic.getSize());
            }
            System.out.println("=====================================");
            
            // 验证必需字段
            if (account == null || account.trim().isEmpty() || "null".equals(account.trim())) {
                return Response.error("账号不能为空");
            }
            if (password == null || password.trim().isEmpty() || "null".equals(password.trim())) {
                return Response.error("密码不能为空");
            }
            if (name == null || name.trim().isEmpty() || "null".equals(name.trim())) {
                return Response.error("姓名不能为空");
            }
            if (gender == null || gender.trim().isEmpty() || "null".equals(gender.trim())) {
                return Response.error("性别不能为空");
            }
            if (age == null || age.trim().isEmpty() || "null".equals(age.trim())) {
                return Response.error("年龄不能为空");
            }
            if (officeId == null || officeId.trim().isEmpty() || "null".equals(officeId.trim())) {
                return Response.error("科室不能为空");
            }
            if (roomId == null || roomId.trim().isEmpty() || "null".equals(roomId.trim())) {
                return Response.error("诊室不能为空");
            }
            if (career == null || career.trim().isEmpty() || "null".equals(career.trim())) {
                return Response.error("职称不能为空");
            }

            Doctor doctor = new Doctor();
            doctor.setAccount(account.trim());
            doctor.setPassword(password.trim());
            doctor.setName(name.trim());
            doctor.setGender(Integer.parseInt(gender.trim()));
            doctor.setAge(Integer.parseInt(age.trim()));
            doctor.setOfficeId(Integer.parseInt(officeId.trim()));
            doctor.setRoomId(Integer.parseInt(roomId.trim()));
            doctor.setCareer(Integer.parseInt(career.trim()));
            if (description != null && !description.trim().isEmpty() && !"null".equals(description.trim())) {
                doctor.setDescription(description.trim());
            }
            
            System.out.println("Doctor object created:");
            System.out.println("Account: " + doctor.getAccount());
            System.out.println("Name: " + doctor.getName());
            System.out.println("Gender: " + doctor.getGender());
            System.out.println("Age: " + doctor.getAge());
            System.out.println("Office ID: " + doctor.getOfficeId());
            System.out.println("Room ID: " + doctor.getRoomId());
            System.out.println("Career: " + doctor.getCareer());
            System.out.println("Description: " + doctor.getDescription());
            
            adminService.addDoctor(doctor, magic);
            System.out.println("Doctor added successfully");
            return Response.success();
        } catch (NumberFormatException e) {
            e.printStackTrace();
            return Response.error("参数格式错误: " + e.getMessage() + "，请检查输入的数字字段是否正确");
        } catch (Exception e) {
            e.printStackTrace();
            return Response.error("增加医生失败: " + e.getMessage());
        }
    }

    //修改医生
    @PutMapping(value = "/doctor", consumes = {"multipart/form-data"})
    public @ResponseBody Response updateDoctor(@RequestParam(required = false, name = "id") Integer id,
                                               @RequestParam(required = false, name = "name") String name,
                                               @RequestParam(required = false, name = "gender") Integer gender,
                                               @RequestParam(required = false, name = "age") Integer age,
                                               @RequestParam(required = false, name = "officeId") Integer officeId,
                                               @RequestParam(required = false, name = "roomId") Integer roomId,
                                               @RequestParam(required = false, name = "career") Integer career,
                                               @RequestParam(required = false, name = "description") String description,
                                               @RequestParam(required = false, name = "magic") MultipartFile magic) {
        try {
            System.out.println("Admin updating doctor with FormData:");
            System.out.println("ID: " + id);
            System.out.println("Name: " + name);
            System.out.println("Gender: " + gender);
            System.out.println("Age: " + age);
            System.out.println("Office ID: " + officeId);
            System.out.println("Room ID: " + roomId);
            System.out.println("Career: " + career);
            System.out.println("Description: " + description);
            
            Doctor doctor = new Doctor();
            doctor.setId(id);
            doctor.setName(name);
            doctor.setGender(gender);
            doctor.setAge(age);
            doctor.setOfficeId(officeId);
            doctor.setRoomId(roomId);
            doctor.setCareer(career);
            doctor.setDescription(description);
            
            adminService.updateDoctor(doctor, magic);
            return Response.success();
        } catch (Exception e) {
            e.printStackTrace();
            return Response.error("修改医生失败: " + e.getMessage());
        }
    }

    //删除医生
    @DeleteMapping("/doctor/{doctorId}")
    public @ResponseBody Response deleteDoctor(@PathVariable int doctorId) {
        try {
            adminService.deleteDoctor(doctorId);
            return Response.success();
        } catch (Exception e) {
            return Response.error("删除医生失败: " + e.getMessage());
        }
    }

    //查询医生排班信息
    @GetMapping("/worktime")
    public @ResponseBody Response getWorktime(@RequestParam(required = false) String doctorName,
                                              @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime begin,
                                              @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime end,
                                              @RequestParam(defaultValue = "1") Integer page,
                                              @RequestParam(defaultValue = "10") Integer size) {
        try {
            Workday workday = new Workday();
            if (doctorName != null) {
                workday.setDoctorName(doctorName);
            }
            Query query = new Query();
            query.setQuery(workday);
            query.setPage(page);
            query.setSize(size);
            query.setBegin(begin);
            query.setEnd(end);
            return Response.success(workdayService.getWorktime(query));
        } catch (Exception e) {
            return Response.error("查询医生排班信息失败: " + e.getMessage());
        }
    }

    //增加医生排班信息
    @PostMapping("/worktime")
    public @ResponseBody Response addWorktime(@RequestBody Workday worktime) {
        try {
            adminService.addWorktime(worktime);
            return Response.success();
        } catch (Exception e) {
            return Response.error("增加医生排班信息失败: " + e.getMessage());
        }
    }

    //删除医生排班信息
    @DeleteMapping("/worktime/{worktimeId}")
    public @ResponseBody Response deleteWorktime(@PathVariable int worktimeId) {
        try {
            adminService.deleteWorktime(worktimeId);
            return Response.success();
        } catch (Exception e) {
            return Response.error("删除医生排班信息失败: " + e.getMessage());
        }
    }

    //查询医生申请信息
    @GetMapping("/apply")
    public @ResponseBody Response getApply(@RequestParam(name = "doctorId", required = false) Integer doctorId,
                                           @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime begin,
                                           @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime end,
                                           @RequestParam(defaultValue = "1") Integer page,
                                           @RequestParam(defaultValue = "10") Integer size) {
        try {
            Apply apply = new Apply();
            if (doctorId != null && doctorId > 0) {
                apply.setDoctorId(doctorId);
            }
            Query query = new Query();
            query.setQuery(apply);
            query.setPage(page);
            query.setSize(size);
            query.setBegin(begin);
            query.setEnd(end);
            return Response.success(applyService.getApply(query));
        } catch (Exception e) {
            return Response.error("查询医生申请信息失败: " + e.getMessage());
        }
    }

    //查询所有待处理申请
    @GetMapping("/apply/pending")
    public @ResponseBody Response getPendingApply(@RequestParam(defaultValue = "1") Integer page,
                                                  @RequestParam(defaultValue = "10") Integer size) {
        try {
            Apply apply = new Apply();
            apply.setState(2);
            Query query = new Query();
            query.setQuery(apply);
            query.setPage(page);
            query.setSize(size);
            return Response.success(applyService.getApply(query));
        } catch (Exception e) {
            return Response.error("查询待处理申请失败: " + e.getMessage());
        }
    }

    //修改医生申请信息
    @PutMapping("/apply")
    public @ResponseBody Response updateApply(@RequestBody Apply apply) {
        try {
            adminService.updateApply(apply);
            return Response.success();
        } catch (Exception e) {
            return Response.error("修改医生申请信息失败: " + e.getMessage());
        }
    }

    //查询患者
    @GetMapping("/patient")
    public @ResponseBody Response getPatient(String name,
                                             @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime begin,
                                             @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime end,
                                             @RequestParam(defaultValue = "1") Integer page,
                                             @RequestParam(defaultValue = "10") Integer size) {
        try {
            Patient patient = new Patient();
            if (name != null && !name.isEmpty()) {
                patient.setName(name);
            }
            Query query = new Query();
            query.setQuery(patient);
            query.setPage(page);
            query.setSize(size);
            query.setBegin(begin);
            query.setEnd(end);
            return Response.success(patientService.getPatient(query));
        } catch (Exception e) {
            return Response.error("查询患者失败: " + e.getMessage());
        }
    }

    //近期日志
    @GetMapping("/log")
    public @ResponseBody Response getLog(
                                         @RequestParam(defaultValue = "1") int page,
                                         @RequestParam(defaultValue = "10") int size) {
        try {
            Query query = new Query();
            query.setPage(page);
            query.setSize(size);
            query.setQuery(StaticData.loginId);
            return Response.success(adminService.getLog(query));
        } catch (Exception e) {
            return Response.error("近期日志失败: " + e.getMessage());
        }
    }

    //药品查询
    @GetMapping("/medicine")
    public @ResponseBody Response getMedicine(@RequestParam(value = "name", required = false) String medicineName,
                                              @RequestParam(defaultValue = "1") int page,
                                              @RequestParam(defaultValue = "10") int size){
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
    //添加药品
    @PostMapping("/medicine")
    public @ResponseBody Response addMedicine(@RequestBody Medicine medicine) {
        try {
            adminService.addMedicine(medicine);
            return Response.success();
        } catch (Exception e) {
            return Response.error("添加药品失败: " + e.getMessage());
        }
    }
    
    //删除药品
    @DeleteMapping("/medicine/{medicineId}")
    public @ResponseBody Response deleteMedicine(@PathVariable int medicineId) {
        try {
            adminService.deleteMedicine(medicineId);
            return Response.success();
        } catch (Exception e) {
            return Response.error("删除药品失败: " + e.getMessage());
        }
    }
    
    //修改药品信息
    @PutMapping("/medicine")
    public @ResponseBody Response updateMedicine(@RequestBody Medicine medicine) {
        try {
            adminService.updateMedicine(medicine);
            return Response.success();
        } catch (Exception e) {
            return Response.error("修改药品信息失败: " + e.getMessage());
        }
    }

    //项目查询
    @GetMapping("/project")
    public @ResponseBody Response getProject(@RequestParam(name = "name", required = false) String projectName,
                                             @RequestParam(defaultValue = "1") int page,
                                             @RequestParam(defaultValue = "10") int size) {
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
    //添加项目
    @PostMapping("/project")
    public @ResponseBody Response addProject(@RequestBody Project project) {
        try {
            adminService.addProject(project);
            return Response.success();
        } catch (Exception e) {
            return Response.error("添加项目失败: " + e.getMessage());
        }
    }
    
    //删除项目
    @DeleteMapping("/project/{projectId}")
    public @ResponseBody Response deleteProject(@PathVariable int projectId){
        try {
            adminService.deleteProject(projectId);
            return Response.success();
        } catch (Exception e) {
            return Response.error("删除项目失败: " + e.getMessage());
        }
    }
    
    //修改项目信息
    @PutMapping("/project")
    public @ResponseBody Response updateProject(@RequestBody Project project){
        try {
            adminService.updateProject(project);
            return Response.success();
        } catch (Exception e) {
            return Response.error("修改项目信息失败: " + e.getMessage());
        }
    }
}