package com.hospital.service;

import com.hospital.pojo.Project;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;

public interface ProjectService {
    void insert(Project project);
    void update(Project project);
    void delete(Integer id);
    ResultData select(Query query);
}
