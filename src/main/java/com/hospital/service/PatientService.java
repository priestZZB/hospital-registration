package com.hospital.service;

import com.hospital.pojo.Patient;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;

public interface PatientService {
    ResultData getPatient(Query query);

    void updatePatient(Patient patient);
}
