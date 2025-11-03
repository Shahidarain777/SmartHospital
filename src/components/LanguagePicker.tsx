import React, { useState } from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet, I18nManager, Alert } from "react-native";
import {  useSelector } from "react-redux";
import { setLanguage, fetchTranslations, setTranslations } from "../redux/slices/i18nSlice";
import { useAppDispatch } from "../redux/hooks";
import RNRestart from "react-native-restart"; 

export default function LanguagePicker() {
  const [visible, setVisible] = useState(false);
  const [currentLang,setCurrentLang]=useState<any>()
  const dispatch = useAppDispatch();

  const languages = useSelector((s: any) => s.i18n.languages);
  const current = useSelector((s: any) => s.i18n.language);

  // fallback if API not yet
  const fallback = [
    { code: "en", name: "English",direction:'ltr' },
    { code: "ur", name: "اردو",direction:'rtl' },
  ];

  const list = languages?.length ? languages : fallback;


  const onSelect = (lang: any) => {
    setCurrentLang(lang)
    dispatch(fetchTranslations(lang.code));
    dispatch(setTranslations(lang.code));
    dispatch(setLanguage({language:lang.code,direction:lang.direction}));
    
  };

  const onClose=()=>{
 const shouldBeRTL = currentLang.direction === "rtl";
    const isCurrentlyRTL = I18nManager.isRTL;


if(shouldBeRTL&&!isCurrentlyRTL){
      I18nManager.allowRTL(shouldBeRTL);
      I18nManager.forceRTL(shouldBeRTL);
    if (RNRestart?.restart) {
        RNRestart.restart();
        }else{
            Alert.alert('Error')
        }
}else if(!shouldBeRTL&&isCurrentlyRTL){
      I18nManager.allowRTL(false);
      I18nManager.forceRTL(false);
    if (RNRestart?.restart) {
        RNRestart.restart();
        }else{
            Alert.alert('Error')
        }

      
}

  setVisible(false);
  }
  const t = useSelector((state:any) => state.i18n.translations);

  return (
    <>
      {/* Open Button */}
      <TouchableOpacity onPress={() => setVisible(true)}>
        <Text style={{ color: "#fff", textAlign: "right", marginBottom: 20 }}>
         {t.select_language}
        </Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.backdrop}>
          <View style={styles.box}>
            <Text style={styles.title}>{t.select_language}</Text>

            {list.map((lang: { code: React.Key | null | undefined; name: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; }) => (
              <TouchableOpacity
                key={lang.code}
                onPress={() => onSelect(lang)}
                style={styles.item}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: current === lang.code ? "700" : "400",
                  }}
                >
                  {lang.name}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity onPress={() => onClose()}>
              <Text style={styles.close}>{t.close}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: 280,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
  },
  title: { fontSize: 18, marginBottom: 12 },
  item: { paddingVertical: 10, borderBottomWidth: 1, borderColor: "#eee" },
  close: {
    textAlign: "center",
    padding: 10,
    marginTop: 10,
    color: "#555",
  },
});
