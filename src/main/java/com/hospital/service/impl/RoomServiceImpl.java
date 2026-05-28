package com.hospital.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.hospital.mapper.DoctorMapper;
import com.hospital.mapper.RoomMapper;
import com.hospital.pojo.Query;
import com.hospital.pojo.ResultData;
import com.hospital.pojo.Room;
import com.hospital.service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RoomServiceImpl implements RoomService {

    @Autowired
    private RoomMapper roomMapper;
    @Autowired
    private DoctorMapper doctorMapper;

    @Override
    public ResultData getRoom(Query query) {
        PageHelper.startPage(query.getPage(),query.getSize());
        List<Room> roomList = roomMapper.getRoom((Room)query.getQuery());
        Page<Room> list = (Page<Room>) roomList;
        return new ResultData(list.getTotal(),4,list.getResult());
    }

    @Override
    public void addRoom(Room room) {
        room.setCreateTime(LocalDateTime.now());
        room.setUpdateTime(LocalDateTime.now());
        roomMapper.addRoom(room);
    }

    @Override
    @Transactional
    public void deleteRoom(int roomId) {
        doctorMapper.setRoomId(roomId);
        roomMapper.deleteRoom(roomId);
    }

    @Override
    public void updateRoom(Room room) {
        room.setUpdateTime(LocalDateTime.now());
        roomMapper.updateRoom(room);
    }
}
