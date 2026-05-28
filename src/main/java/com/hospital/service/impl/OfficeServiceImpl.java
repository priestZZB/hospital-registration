package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.DoctorMapper;
import com.hospital.mapper.OfficeMapper;
import com.hospital.mapper.RoomMapper;
import com.hospital.pojo.Office;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.service.OfficeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OfficeServiceImpl implements OfficeService {
    @Autowired
    private OfficeMapper officeMapper;
    @Autowired
    private RoomMapper roomMapper;
    @Autowired
    private DoctorMapper doctorMapper;

    @Override
    public ResultData getOffice(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Office> officeList = officeMapper.getOffice((String) query.getQuery());
        Page<Office> list = (Page<Office>) officeList;
        return new ResultData(list.getTotal(),3,list.getResult());
    }

    @Override
    public void addOffice(Office office) {
        office.setCreateTime(LocalDateTime.now());
        office.setUpdateTime(LocalDateTime.now());
        officeMapper.addOffice(office);
    }

    @Override
    @Transactional
    public void deleteOffice(int officeId) {
        doctorMapper.setOfficeId(officeId);
        roomMapper.setOfficeId(officeId);
        officeMapper.deleteOffice(officeId);
    }

    @Override
    public void updateOffice(Office office) {
        office.setUpdateTime(LocalDateTime.now());
        officeMapper.updateOffice(office);
    }
}
