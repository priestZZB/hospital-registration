package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.ProjectMapper;
import com.hospital.pojo.Project;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectServiceImpl implements ProjectService {

    @Autowired
    private ProjectMapper projectMapper;

    @Override
    public void insert(Project project) {
        projectMapper.insert(project);
    }

    @Override
    public void update(Project project) {
        projectMapper.update(project);
    }

    @Override
    public void delete(Integer id) {
        projectMapper.delete(id);
    }

    @Override
    public ResultData select(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Project> projects = projectMapper.select((Project)query.getQuery());
        Page<Project> list = (Page<Project>) projects;
        return new ResultData(list.getTotal(),11,list.getResult());
    }
}
