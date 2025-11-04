import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

const pad = (num: number, size: number) => num.toString().padStart(size, '0');

const App = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    if (!running) {
      setRunning(true);
      const start = Date.now() - time;
      intervalRef.current = setInterval(() => setTime(Date.now() - start), 10);
    }
  };


  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setRunning(false);
  }

  const reset = () => {
    stop();
    setTime(0);
  };

  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const centiseconds = Math.floor((time % 1000) / 10);

  return (
    <View style={styles.container}>
      <Text style={styles.time}>
        {pad(minutes, 2)}:{pad(seconds, 2)}:{pad(centiseconds, 2)}
      </Text>
      <Text style={styles.name} >Valentin Hernández</Text>
      <Pressable style={styles.buttonOne} onPress={start} onLongPress={reset} >
        <Text style={{color: "#fff"}} >
          Iniciar
        </Text>
      </Pressable>
      <Pressable style={styles.buttonTwo} onPress={stop} onLongPress={reset} >
        <Text style={{color: "#fff"}} >
          Detener
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50, backgroundColor: "#26c49aff" },
  time: { fontSize: 40, marginBottom: 20, fontVariant: ['tabular-nums'], backgroundColor: "#000", color: "#fff", padding: 10, borderRadius: 8 },
  name: {color: "#fff", fontSize: 20, fontWeight: 800},
  buttonOne: { position: 'absolute', bottom: 50, left: 20, backgroundColor: "#287fd1ff", padding: 10, borderRadius: 8 },
  buttonTwo: { position: 'absolute', bottom: 50, right: 20, backgroundColor: "#ae2b2bff", padding: 10, borderRadius: 8 }
});

export default App;