package com.hospital.service;

import com.hospital.pojo.Doctor;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;

public interface DoctorService {
    ResultData getDoctor(Query query);

    void updateDoctor(Doctor doctor);

    void addDoctor(Doctor doctor);

    void deleteDoctor(int doctorId);
}
