package com.hospital.mapper;

import com.hospital.pojo.Medicine;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface MedicineMapper {
    void insert(Medicine medicine);

    void delete(Integer id);

    void update(Medicine medicine);

    List<Medicine> select(Medicine medicine);
}
