import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Image, TouchableWithoutFeedback } from 'react-native';
import { createAudioPlayer } from 'expo-audio';
import { Accelerometer } from 'expo-sensors';
import { StatusBar } from 'expo-status-bar';

const BELL_ICON = require('./assets/bell.png');
const BELL_SOUND = require('./assets/bell.mp3');
const MAX_SIMULTANEOUS_BELLS = 50;
const RING_DURATION_MS = 5000; // 5 seconds for overlapping count

export default function App() {
  // Track currently playing bell players
  const activePlayersRef = useRef([]);
  const lastShakeTimestamp = useRef(Date.now());

  // Cleanup finished/expired players before new ring
  const cleanupPlayers = () => {
    const now = Date.now();
    activePlayersRef.current = activePlayersRef.current.filter(obj => {
      // Remove expired (for count), always remove finished (for memory)
      if (obj.player._removed) return false; // custom flag
      if ((now - obj.startedAt > RING_DURATION_MS)) obj.ringExpired = true;
      return true;
    });
  };

  useEffect(() => {
    // Accelerometer subscription
    let subscription;
    const subscribe = () => {
      subscription = Accelerometer.addListener(handleAccelerometerData);
      Accelerometer.setUpdateInterval(100);
    };
    subscribe();
    return () => {
      if (subscription) subscription.remove();
      // Remove all players
      activePlayersRef.current.forEach(obj => { try { obj.player.remove(); } catch {} });
      activePlayersRef.current = [];
    };
    // eslint-disable-next-line
  }, []);

  // Shake detection logic
  const handleAccelerometerData = (data) => {
    const totalForce = Math.sqrt(
      data.x * data.x + data.y * data.y + data.z * data.z
    );
    const now = Date.now();
    if (totalForce > 1.7 && now - lastShakeTimestamp.current > 250) {
      lastShakeTimestamp.current = now;
      playBellSound();
    }
  };

  // Get count of "active" rings (started within RING_DURATION)
  const activeRingCount = () => {
    const now = Date.now();
    return activePlayersRef.current.filter(obj => !obj.ringExpired && (now - obj.startedAt <= RING_DURATION_MS)).length;
  };

  // Play sound (overlapping, limited to active rings)
  const playBellSound = async () => {
    cleanupPlayers();
    if (activeRingCount() >= MAX_SIMULTANEOUS_BELLS) return;
    const player = createAudioPlayer(BELL_SOUND);
    player.play();
    // Mark start time
    const startedAt = Date.now();
    const obj = { player, startedAt, ringExpired: false };
    activePlayersRef.current.push(obj);
    // Listen for playback end so we can clean up for memory
    player.addListener('playbackStatusUpdate', status => {
      if (!status.playing) {
        player.remove();
        obj.player._removed = true;
      }
    });
  };

  return (
    <TouchableWithoutFeedback onPress={playBellSound}>
      <View style={styles.container}>
        <StatusBar style="dark" />
        <Image source={BELL_ICON} style={styles.bell} resizeMode="contain" />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B3E5FC', // lighter sky blue
    alignItems: 'center',
    justifyContent: 'center',
  },
  bell: {
    width: 160,
    height: 160,
  },
});
