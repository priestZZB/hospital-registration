package com.hospital.service;

import com.hospital.pojo.Medicine;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;

public interface MedicineService {
    void insert(Medicine medicine);

    void delete(Integer id);

    void update(Medicine medicine);

    ResultData select(Query query);
}
