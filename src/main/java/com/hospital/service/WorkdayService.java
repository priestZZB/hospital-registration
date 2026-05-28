package com.hospital.service;

import com.hospital.pojo.Apply;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.pojo.Workday;

public interface WorkdayService {
    ResultData getWorktime(Query query);

    void setPatientNum(int workdayId, int patientNum);

    void leaveApply(Apply apply);

    void addWorktime(Workday worktime);

    void deleteWorktime(int worktimeId);
}
