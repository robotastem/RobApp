char text; // Define text as a single character variable

void setup() {
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  
  Serial.begin(9600);
  digitalWrite(5, LOW);
  digitalWrite(6, LOW);
  digitalWrite(7, LOW);
  digitalWrite(8, LOW);
  digitalWrite(9, LOW);
  digitalWrite(10, LOW);
}

void loop() {
  if (Serial.available() > 0) {
    text = Serial.read(); // Read a single character from serial
    Serial.print(text);
    Serial.print("\n");
    
    if (text == '1') { // Compare received character with '1'
      digitalWrite(5, HIGH);
    } 
    else if (text == '0') { // Compare received character with '0'
      digitalWrite(5, LOW);
    }
    else if (text == '2') { // Compare received character with '2'
      digitalWrite(6, HIGH);
    } 
    else if (text == '3') { // Compare received character with '3'
      digitalWrite(6, LOW);
    }
    else if (text == '4') { // Compare received character with '4'
      digitalWrite(7, HIGH);
    } 
    else if (text == '5') { // Compare received character with '5'
      digitalWrite(7, LOW);
    }
     else if (text == '6') { // Compare received character with '6'
      digitalWrite(8, HIGH);
    } 
    else if (text == '7') { // Compare received character with '7'
      digitalWrite(8, LOW);
    }
     else if (text == 'a') { // Compare received character with '14'
      digitalWrite(9, HIGH);
    } 
    else if (text == 'b') { // Compare received character with '11'
      digitalWrite(9, LOW);
    }
     else if (text == 'c') { // Compare received character with '12'
      digitalWrite(10, HIGH);
    } 
    else if (text == 'd') { // Compare received character with '13'
      digitalWrite(10, LOW);
    }
     
     else if (text == '9') { // Compare received character with '9' for "on all"
      digitalWrite(5, HIGH);
      digitalWrite(6, HIGH);
      digitalWrite(7, HIGH);
      digitalWrite(8, HIGH);
      digitalWrite(9, HIGH);
      digitalWrite(10, HIGH);
    }
    else if (text == '8') { // Compare received character with '8' for "off all"
      digitalWrite(5, LOW);
      digitalWrite(6, LOW);
      digitalWrite(7, LOW);
      digitalWrite(8, LOW);
      digitalWrite(9, LOW);
      digitalWrite(10, LOW);
    }
  }

  delay(100);
}