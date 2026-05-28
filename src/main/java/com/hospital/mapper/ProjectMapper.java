package com.hospital.mapper;

import com.hospital.pojo.Project;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ProjectMapper {
    void insert(Project project);

    void update(Project project);

    void delete(Integer id);

    List<Project> select(Project project);
}
