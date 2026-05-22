import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, Modal, Platform, Image, ScrollView } from 'react-native';
import RNBluetoothClassic from 'react-native-bluetooth-classic';
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Toast from 'react-native-toast-message';
import Spinner from 'react-native-loading-spinner-overlay';

const Homescreen = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [deviceConnection, setDeviceConnection] = useState(null);
  const [showDeviceModal, setShowDeviceModal] = useState(false);
  const [pinStates, setPinStates] = useState({
    5: false,
    6: false,
    7: false,
    8: false,
    9: false,
    10: false,
  });

  // Check if Bluetooth is available and enabled
  const checkBluetooth = async () => {
    const available = await RNBluetoothClassic.isBluetoothAvailable();
    if (!available) {
      Alert.alert('Bluetooth is not available');
      return;
    }

    const enabled = await RNBluetoothClassic.isBluetoothEnabled();
    if (!enabled) {
      await RNBluetoothClassic.requestBluetoothEnabled();
      console.log('Requesting Bluetooth to be enabled');
    }

    listDevices();
  };

  // List paired devices
  const listDevices = async () => {
    try {
      const pairedDevices = await RNBluetoothClassic.getBondedDevices();
      setDevices(pairedDevices);
    } catch (error) {
      console.log("Error listing devices:", error);
      Alert.alert('Error', 'Failed to list Bluetooth devices.');
    }
  };
  const [isLoading, setIsLoading] = useState(false);

  // Connect to the selected device and set up onDataReceived listener
  const connectToDevice = async (device) => {
    try {
      setIsLoading(true);
      const connectionOptions = {
        CONNECTOR_TYPE: "rfcomm",
        DELIMITER: "\n",
        DEVICE_CHARSET: Platform.OS === "ios" ? 1536 : "utf-8",
      };

      const connection = await device.connect(connectionOptions);
      setIsLoading(false);

      if (connection) {
        setDeviceConnection(connection);
        setSelectedDevice(device);
        setIsConnected(true);
        setShowDeviceModal(false);
        console.log('Connected to', device.name);

        device.onDataReceived((data) => {
          console.log('Data received:', data);
        });

        Toast.show({
          type: 'success',
          position: 'bottom',
          text1: `Connected to ${device.name}`,
          visibilityTime: 3000,
        });
      } else {
        throw new Error('Failed to connect to the device');
      }
    } catch (error) {
      setIsLoading(false);
      console.log("Error connecting to device:", error);
      Alert.alert('Error', 'Failed to connect to the Bluetooth device.');
    }
  };

  // Send data to the connected device
  const sendData = async (data) => {
    if (!isConnected) {
      Alert.alert('Error', 'Please connect to a device first');
      return;
    }

    if (selectedDevice) {
      try {
        await selectedDevice.write(data);
        console.log('Data sent:', data);
      } catch (error) {
        console.log("Error sending data:", error);
        Alert.alert('Error', 'Failed to send data.');
      }
    }
  };

  // Toggle Pin State and send data command
  const togglePinState = (pin, commandOn, commandOff) => {
    const newState = { ...pinStates, [pin]: !pinStates[pin] };
    setPinStates(newState);
    const command = newState[pin] ? commandOn : commandOff; // Toggle pin on/off
    sendData(command);
  };

  // Disconnect the device
  const disconnectDevice = async () => {
    if (isConnected && selectedDevice) {
      try {
        await selectedDevice.disconnect();
        setIsConnected(false);
        setDeviceConnection(null);
        console.log('Disconnected from device');
        Toast.show({
          type: 'error',
          position: 'bottom',
          text1: `Disconnected from ${selectedDevice.name}`,
          visibilityTime: 2000,
        });
      } catch (error) {
        console.log('Error disconnecting from device:', error);
        Alert.alert('Error', 'Failed to disconnect from the device.');
      }
    }
  };

  // Use the useEffect hook to initialize Bluetooth and list devices
  useEffect(() => {
    checkBluetooth();

    // return () => {
    //   if (isConnected && deviceConnection) {
    //     deviceConnection.disconnect();
    //   }
    // };
  }, []);

  // Handle Bluetooth Icon Press
  const handleBluetoothIconPress = async () => {
    const enabled = await RNBluetoothClassic.isBluetoothEnabled();
    if (!enabled) {
      await RNBluetoothClassic.requestBluetoothEnabled();
      console.log('Requesting Bluetooth to be enabled');
      return;
    }

    if (isConnected) {
      disconnectDevice();
    } else {
      setShowDeviceModal(true);
    }
  };

  return (
    <View className="flex-1 bg-gray-200">
      <Spinner visible={isLoading} textContent="Connecting..." textStyle={{ color: '#FFF' }} />
      {/* Header Section */}
      <View className="bg-gray-300 px-4 py-2 w-full absolute top-0 left-0 right-0 z-10 flex flex-row items-center justify-between shadow-lg ">
        <Image source={require('../assets/logo.png')} className="w-24 h-16 resize-mode-contain" />
        <Text className="text-green-500 text-xl font-extrabold flex-1">Smart Office App</Text>
        <TouchableOpacity onPress={handleBluetoothIconPress}>
          <MaterialIcons
            name={isConnected ? 'bluetooth-disabled' : 'bluetooth-connected'}
            size={30}
            color={isConnected ? 'red' : 'green'}
          />
        </TouchableOpacity>
      </View>

      {/* Device Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showDeviceModal}
        onRequestClose={() => setShowDeviceModal(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white p-6 rounded-xl w-4/5 max-h-4/5">
            <Text className="text-lg font-bold mb-4">Select a Device</Text>
            <FlatList
              data={devices}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => connectToDevice(item)}>
                  <View className="p-3 mb-2 bg-gray-300 rounded-md">
                    <Text>{item.name}</Text>
                  </View>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id}
            />
            <TouchableOpacity onPress={() => setShowDeviceModal(false)} className="mt-4 bg-gray-200 p-2 rounded-md">
              <Text className="text-blue-500">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Pin Controls */}
      <ScrollView className="mt-32 px-4">
        {/* Row 1 */}
        <View className="flex flex-row justify-between mb-8">
          {/* Pin 5 */}
          <View className="relative">
            <Image
              source={require('../assets/coding_class.jpg')}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <TouchableOpacity
              onPress={() => togglePinState(5, '1', '0')} // Send '1' to turn on, '0' to turn off
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <MaterialIcons
                name={pinStates[5] ? 'lightbulb' : 'lightbulb-outline'}
                size={50}
                color={pinStates[5] ? 'yellow' : 'white'}
              />
            </TouchableOpacity>
            <Text className="text-center mt-2 font-extrabold text-xl text-green-600">Coding Classroom</Text>
          </View>

          {/* Pin 6 */}
          <View className="relative">
            <Image
              source={require('../assets/corridor.jpg')}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <TouchableOpacity
              onPress={() => togglePinState(6, '2', '3')} // Send '2' to turn on, '3' to turn off
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <MaterialIcons
                name={pinStates[6] ? 'lightbulb' : 'lightbulb-outline'}
                size={50}
                color={pinStates[6] ? 'yellow' : 'white'}
              />
            </TouchableOpacity>
            <Text className="text-center mt-2 font-extrabold text-xl text-green-600">Passage</Text>
          </View>
        </View>

        {/* Row 2 */}
        <View className="flex flex-row justify-between mb-8">
          {/* Pin 7 */}
          <View className="relative">
            <Image
              source={require('../assets/reception.jpg')}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <TouchableOpacity
              onPress={() => togglePinState(7, '4', '5')} // Send '4' to turn on, '5' to turn off
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <MaterialIcons
                name={pinStates[7] ? 'lightbulb' : 'lightbulb-outline'}
                size={50}
                color={pinStates[7] ? 'yellow' : 'white'}
              />
            </TouchableOpacity>
            <Text className="text-center mt-2 font-extrabold text-xl text-green-600">Reception</Text>
          </View>

          {/* Pin 8 */}
          <View className="relative">
            <Image
              source={require('../assets/next_to_reception.jpg')}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <TouchableOpacity
              onPress={() => togglePinState(8, '6', '7')} // Send '6' to turn on, '7' to turn off
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <MaterialIcons
                name={pinStates[8] ? 'lightbulb' : 'lightbulb-outline'}
                size={50}
                color={pinStates[8] ? 'yellow' : 'white'}
              />
            </TouchableOpacity>
            <Text className="text-center mt-2 font-extrabold text-xl text-green-600">By Reception</Text>
          </View>
        </View>

        {/* Row 3 */}
        <View className="flex flex-row justify-between mb-8">
          {/* Pin 9 */}
          <View className="relative">
            <Image
              source={require('../assets/logo.png')}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <TouchableOpacity
              onPress={() => togglePinState(9, 'a', 'b')} // Send 'a' to turn on, 'b' to turn off
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <MaterialIcons
                name={pinStates[9] ? 'lightbulb' : 'lightbulb-outline'}
                size={50}
                color={pinStates[9] ? 'yellow' : 'white'}
              />
            </TouchableOpacity>
            <Text className="text-center mt-2 font-extrabold text-xl text-green-600">Other</Text>
          </View>

          {/* Pin 10 */}
          {/* <View className="relative">
            <Image
              source={require('../assets/logo.png')}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <TouchableOpacity
              onPress={() => togglePinState(10, 'c', 'd')} // Send 'c' to turn on, 'd' to turn off
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <MaterialIcons
                name={pinStates[10] ? 'lightbulb' : 'lightbulb-outline'}
                size={50}
                color={pinStates[10] ? 'yellow' : 'white'}
              />
            </TouchableOpacity>
            <Text className="text-center mt-2 font-extrabold text-xl text-green-600">All</Text>
          </View> */}

          {/* Pin 10 */}
          <View className="relative">
            <Image
              source={require('../assets/logo.png')}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <TouchableOpacity
              onPress={() => togglePinState(10, '9', '8')} // Send 'c' to turn on, 'd' to turn off
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <MaterialIcons
                name={pinStates[10] ? 'lightbulb' : 'lightbulb-outline'}
                size={50}
                color={pinStates[10] ? 'yellow' : 'white'}
              />
            </TouchableOpacity>
            <Text className="text-center mt-2 font-extrabold text-xl text-green-600">All</Text>
          </View>


        </View>

      </ScrollView>

      {/* This is the Toast container */}
      <Toast ref={(ref) => Toast.setRef(ref)} />
    </View>
  );
};

export default Homescreen;
