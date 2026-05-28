package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.ApplyMapper;
import com.hospital.pojo.Apply;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.service.ApplyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ApplyServiceImpl implements ApplyService {

    @Autowired
    private ApplyMapper applyMapper;

    @Override
    public ResultData getApply(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Apply> applyList = applyMapper.getApply((Apply) query.getQuery());
        Page<Apply> list = (Page<Apply>) applyList;
        return new ResultData(list.getTotal(),7,list.getResult());
    }

    @Override
    public void updateApply(Apply apply) {
        apply.setUpdateTime(LocalDateTime.now());
        applyMapper.updateApply(apply);
    }
}
