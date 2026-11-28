import { Alert, Platform } from 'react-native';
export function showAlert(title, message, buttons = []) {
  if (Platform.OS !== 'web') return Alert.alert(title, message, buttons);
  const action = buttons[buttons.length - 1];
  if (buttons.length > 1) {
    if (globalThis.confirm(`${title}\n${message}`)) action?.onPress?.();
  } else {
    globalThis.alert(`${title}\n${message}`);
    action?.onPress?.();
  }
}
