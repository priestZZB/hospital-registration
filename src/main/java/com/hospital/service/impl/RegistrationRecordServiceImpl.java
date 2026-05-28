package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.RegistrationRecordMapper;
import com.hospital.pojo.Query;
import com.hospital.pojo.RegistrationRecord;
import com.hospital.pojo.ResultData;
import com.hospital.pojo.StaticData;
import com.hospital.service.RegistrationRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class RegistrationRecordServiceImpl implements RegistrationRecordService {

    @Autowired
    private RegistrationRecordMapper registrationRecordMapper;

    @Override
    public String register(RegistrationRecord record) {
        String orderNum=(String.valueOf(LocalDateTime.now())
                .replace("-","").replace(":","").replace(" ", "")
                + UUID.randomUUID().toString().replace("-","")).replace(".", "");
        record.setPatientId(StaticData.loginId);
        record.setState(3);
        record.setOrderNum(orderNum);
        record.setCreateTime(LocalDateTime.now());
        record.setUpdateTime(LocalDateTime.now());
        registrationRecordMapper.insert(record);
        StaticData.recordId=record.getId();
        return orderNum;
    }

    @Override
    public void setState(int recordId,int state) {
        registrationRecordMapper.setStateById(recordId, state);
    }

    @Override
    public void cancel(int registrationId) {
        registrationRecordMapper.delectById(registrationId);
    }

    @Override
    public ResultData getRecord(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<RegistrationRecord> registrationRecordList = registrationRecordMapper.getRecord((RegistrationRecord) query.getQuery(), query.getBegin(), query.getEnd());
        Page<RegistrationRecord> list = (Page<RegistrationRecord>) registrationRecordList;
        return new ResultData(list.getTotal(),6,list.getResult());
    }

    @Override
    public void diagnosis(int recordId, String medicine, String project) {
        registrationRecordMapper.diagnosis(recordId, medicine, project, LocalDateTime.now());
    }
}
