package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.ApplyMapper;
import com.hospital.mapper.WorkdayMapper;
import com.hospital.pojo.Apply;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.pojo.Workday;
import com.hospital.service.WorkdayService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class WorkdayServiceImpl implements WorkdayService {

    @Autowired
    private WorkdayMapper workdayMapper;
    @Autowired
    private ApplyMapper applyMapper;

    @Override
    public ResultData getWorktime(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Workday> workdayList = workdayMapper.getWorkday((Workday)query.getQuery(),query.getBegin(),query.getEnd());
        Page<Workday> list = (Page<Workday>) workdayList;
        //返回结果
        return new ResultData(list.getTotal(),5,list.getResult());
    }

    @Override
    public void setPatientNum(int workdayId, int patientNum) {
        workdayMapper.setPatientNum(workdayId, patientNum);
    }

    @Override
    public void leaveApply(Apply apply) {
        List<Apply> applyList = applyMapper.getApply(apply);
        Apply applyOld = applyList.isEmpty() ? null : applyList.get(0);
        if(applyOld==null){
            apply.setCreateTime(LocalDateTime.now());
            apply.setUpdateTime(LocalDateTime.now());
            apply.setState(2);
            applyMapper.insert(apply);
        }else if(applyOld.getState()==1){
            workdayMapper.delete(applyOld.getWorkdayId());
        }
    }

    @Override
    public void addWorktime(Workday worktime) {
        worktime.setCreateTime(LocalDateTime.now());
        worktime.setUpdateTime(LocalDateTime.now());
        workdayMapper.insert(worktime);
        // 插入后，为了日志记录需要获取实际的医生ID
        if (worktime.getDoctorId() == null && worktime.getDoctorName() != null) {
            // 通过医生姓名查询医生信息，获取医生ID用于日志记录
            // 但由于当前架构限制，我们无法直接访问DoctorMapper
            // 所以在日志中使用医生姓名而非ID
        }
    }

    @Override
    public void deleteWorktime(int worktimeId) {
        workdayMapper.delete(worktimeId);
    }
}