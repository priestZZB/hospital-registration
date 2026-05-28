package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.PatientMapper;
import com.hospital.pojo.Patient;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PatientServiceImpl implements PatientService {

    @Autowired
    private PatientMapper patientMapper;

    @Override
    public ResultData getPatient(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Patient> patientList = patientMapper.getPatient((Patient) query.getQuery(),query.getBegin(),query.getEnd());
        Page<Patient> list = (Page<Patient>) patientList;
        return new ResultData(list.getTotal(),2,list.getResult());
    }

    @Override
    public void updatePatient(Patient patient) {
        patient.setUpdateTime(LocalDateTime.now());
        patientMapper.updatePatient(patient);
    }
}
