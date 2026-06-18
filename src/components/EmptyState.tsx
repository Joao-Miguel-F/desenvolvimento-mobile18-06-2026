import React from 'react';
import { View } from 'react-native';
import { Heading, Text } from '@gluestack-ui/themed';

const EmptyState = () => {
  return (
    <View className="flex-1 justify-center items-center p-8 mt-10">
      <Heading size="xl" className="text-gray-800 text-center">
        Nenhuma tarefa encontrada
      </Heading>
      <Text size="md" className="text-gray-500 text-center mt-2">
        Você ainda não tem tarefas cadastradas. Clique em "Nova Tarefa" para começar!
      </Text>
    </View>
  );
};

export default EmptyState;
