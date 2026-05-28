package com.hospital.controller;

import com.hospital.pojo.*;
import com.hospital.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@Controller
@RequestMapping("/patient")
public class PatientController {

    @Autowired
    private OfficeService officeService;
    @Autowired
    private DoctorService doctorService;
    @Autowired
    private PatientService patientService;
    @Autowired
    private WorkdayService workdayService;
    @Autowired
    private RegistrationRecordService registrationRecordService;

    // 患者主页面
    @GetMapping("/main")
    public String patientIndex() {
        return "patient/index";
    }

    // 患者仪表板页面
    @GetMapping
    public String patientDashboard() {
        return "patient/dashboard";
    }

    //科室查询
    @GetMapping("/offices")
    @ResponseBody
    public Response getOffice(String officeName,
                              @RequestParam(defaultValue = "1") Integer page,
                              @RequestParam(defaultValue = "10") Integer size) {
        try {
            //查询科室
            Query query = new Query();
            query.setQuery(officeName);
            query.setPage(page);
            query.setSize(size);
            //返回结果
            return Response.success(officeService.getOffice(query));
        } catch (Exception e) {
            return Response.error("查询科室失败: " + e.getMessage());
        }
    }

    //根据科室id医生查询
    @GetMapping("/doctors")
    @ResponseBody
    public Response getDoctor(@RequestParam("officeId") int officeId,
                              @RequestParam(name = "name", required = false) String name,
                              @RequestParam(name = "gender", required = false,defaultValue = "3") int gender,
                              @RequestParam(name = "career", required = false,defaultValue = "6") int career,
                              @RequestParam(defaultValue = "1") Integer page,
                              @RequestParam(defaultValue = "10") Integer size) {
        try {
            //查询医生
            Doctor doctor = new Doctor();
            doctor.setOfficeId(officeId);
            doctor.setName(name);
            if (gender==0 || gender==1) {
                doctor.setGender(gender);
            }
            if (career>=1 && career<=5) {
                doctor.setCareer(career);
            }
            Query query = new Query();
            query.setQuery(doctor);
            query.setPage(page);
            query.setSize(size);
            //返回结果
            return Response.success(doctorService.getDoctor(query));
        } catch (Exception e) {
            return Response.error("查询医生失败: " + e.getMessage());
        }
    }

    //根据医生Id查询该医生排班
    @GetMapping("/doctors/workdays")
    @ResponseBody
    public Response getWorktime(int doctorId,
                                @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime begin,
                                @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") LocalDateTime end,
                                @RequestParam(defaultValue = "1") Integer page,
                                @RequestParam(defaultValue = "10") Integer size) {
        try {
            // 查询医生排班信息
            Workday workday = new Workday();
            workday.setDoctorId(doctorId);
            Query query = new Query();
            query.setQuery(workday);
            query.setBegin(begin);
            query.setEnd(end);
            query.setPage(page);
            query.setSize(size);
            return Response.success(workdayService.getWorktime(query));
        } catch (Exception e) {
            return Response.error("查询排班信息失败: " + e.getMessage());
        }
    }

    //预约挂号
    @PostMapping("/appointment")
    @ResponseBody
    @Transactional(rollbackFor = Exception.class)
    public Response register(@RequestBody RegistrationRecord record) {
        try {
            workdayService.setPatientNum(record.getWorkdayId(), record.getSerialNumber());
            return Response.success(registrationRecordService.register(record));
        } catch (Exception e) {
            return Response.error("预约挂号失败: " + e.getMessage());
        }
    }

    //支付
    @PutMapping("/pay")
    @ResponseBody
    public Response pay(@RequestBody Map<String, Boolean> payload) {
        try {
            Boolean success = payload.get("success");
            if (success != null && success) {
                registrationRecordService.setState(StaticData.recordId,1);
                return Response.success();
            } else {
                return Response.error("支付失败");
            }
        } catch (Exception e) {
            return Response.error("支付失败: " + e.getMessage());
        }
    }

    //个人信息返回
    @GetMapping("/profile")
    @ResponseBody
    public Response getPatient() {
        try {
            //查询病人基本信息
            Patient patient = new Patient();
            patient.setId(StaticData.loginId);
            Query query = new Query();
            query.setQuery(patient);
            query.setPage(1);
            query.setSize(10);
            return Response.success(patientService.getPatient(query));
        } catch (Exception e) {
            return Response.error("查询病人信息失败: " + e.getMessage());
        }
    }

    //修改个人信息
    @PutMapping("/update")
    @ResponseBody
    public Response updatePatient(@RequestBody Patient patient) {
        try {
            patientService.updatePatient(patient);
            return Response.success();
        } catch (Exception e) {
            return Response.error("修改病人信息失败: " + e.getMessage());
        }
    }

    //取消挂号预约
    @DeleteMapping("/cancel/{recordId}")
    @ResponseBody
    public Response cancel(@PathVariable int recordId) {
        try {
            registrationRecordService.cancel(recordId);
            return Response.success();
        } catch (Exception e) {
            return Response.error("取消挂号失败: " + e.getMessage());
        }
    }
}