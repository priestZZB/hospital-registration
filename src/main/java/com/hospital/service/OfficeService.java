package com.hospital.service;

import com.hospital.pojo.Office;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;

public interface OfficeService {
    ResultData getOffice(Query query);

    void addOffice(Office office);

    void deleteOffice(int officeId);

    void updateOffice(Office office);
}
