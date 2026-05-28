package com.hospital.mapper;

import com.hospital.pojo.Apply;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ApplyMapper {
    List<Apply> getApply(Apply apply);

    void insert(Apply apply);

    void updateApply(Apply apply);
}
