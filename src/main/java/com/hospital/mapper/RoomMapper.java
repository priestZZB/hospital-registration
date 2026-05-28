package com.hospital.mapper;

import com.hospital.pojo.Room;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface RoomMapper {
    List<Room> getRoom(Room room);

    void addRoom(Room room);

    void setOfficeId(int officeId);

    void deleteRoom(int roomId);

    void updateRoom(Room room);
}
