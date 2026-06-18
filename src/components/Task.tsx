import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather, AntDesign } from '@expo/vector-icons';

interface TaskProps {
  text: string;
  updateMode: () => void;
  deleteTask: () => void;
}

const Task: React.FC<TaskProps> = ({ text, updateMode, deleteTask }) => {
  return (
    <View className="bg-white p-4 rounded-lg shadow-sm mb-4 flex-row items-center justify-between">
      <Text className="text-black text-base flex-1">{text}</Text>
      <View className="flex-row gap-4 ml-4">
        <TouchableOpacity onPress={updateMode} className="p-1">
          <Feather name="edit" size={20} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity onPress={deleteTask} className="p-1">
          <AntDesign name="delete" size={20} color="#ff4d4d" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Task;
