package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.MedicineMapper;
import com.hospital.pojo.Medicine;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.service.MedicineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicineServiceImpl implements MedicineService {

    @Autowired
    private MedicineMapper medicineMapper;

    @Override
    public void insert(Medicine medicine) {
        medicineMapper.insert(medicine);
    }

    @Override
    public void delete(Integer id) {
        medicineMapper.delete(id);
    }

    @Override
    public void update(Medicine medicine) {
        medicineMapper.update(medicine);
    }

    @Override
    public ResultData select(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Medicine> medicines = medicineMapper.select((Medicine)query.getQuery());
        Page<Medicine> list = (Page<Medicine>)medicines;
        return new ResultData(list.getTotal(),10,list.getResult());
    }
}
