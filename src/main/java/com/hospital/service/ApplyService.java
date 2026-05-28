package com.hospital.service;

import com.hospital.pojo.Apply;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;

public interface ApplyService {
    ResultData getApply(Query query);

    void updateApply(Apply apply);
}
