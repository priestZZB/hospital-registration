package com.hospital.mapper;

import com.hospital.pojo.Office;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface OfficeMapper {
    List<Office> getOffice(String officeName);

    void addOffice(Office office);

    void deleteOffice(int officeId);

    void updateOffice(Office office);
}
