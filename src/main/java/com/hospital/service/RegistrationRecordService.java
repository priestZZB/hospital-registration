package com.hospital.service;

import com.hospital.pojo.Query;
import com.hospital.pojo.RegistrationRecord;
import com.hospital.pojo.ResultData;

public interface RegistrationRecordService {
    String register(RegistrationRecord record);

    void setState(int recordId,int state);

    void cancel(int registrationId);

    ResultData getRecord(Query query);

    void diagnosis(int recordId, String medicine, String project);
}
