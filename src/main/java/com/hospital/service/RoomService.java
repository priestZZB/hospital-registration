package com.hospital.service;

import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.pojo.Room;

public interface RoomService {
    ResultData getRoom(Query query);

    void addRoom(Room room);

    void deleteRoom(int roomId);

    void updateRoom(Room room);
}
