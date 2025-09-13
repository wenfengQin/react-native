import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const ProfilePage = () => {
  return (
    <ScrollView style={styles.container}>
      {/* 头部信息 */}
      <View style={styles.header}>
        <Text style={styles.title}>个人中心</Text>
      </View>

      <View style={styles.content}>
        {/* 用户信息卡片 */}
        <View style={styles.userCard}>
          <Image
            source={require('./images/touxiang.png')}
            style={styles.avatar}
          />
          <View style={styles.userInfo}>
            <Text style={styles.name}>陈思远</Text>
            <Text style={styles.username}>@siyuan_chen</Text>
            <Text style={styles.description}>全栈开发工程师</Text>
          </View>
          <TouchableOpacity style={styles.arrowIcon}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
        {/* 功能列表 */}
        <View style={styles.section}>
          <View style={styles.sectionTitle}>
            <Image source={require('./images/account_icon.png')} style={styles.iconImage} />
            <Text style={styles.sectionTitleText}>账户管理</Text>
          </View>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/profile_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>个人资料</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/security_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>账号安全</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/privacy_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>隐私设置</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* 系统设置 */}
        <View style={styles.section}>
          <View style={styles.sectionTitle}>
            <Image source={require('./images/settings_icon.png')} style={styles.iconImage} />
            <Text style={styles.sectionTitleText}>系统设置</Text>
          </View>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/notification_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>通知提醒</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/darkmode_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>深色模式</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/clear_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>清除缓存</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* 关于 */}
        <View style={styles.section}>
          <View style={styles.sectionTitle}>
            <Image source={require('./images/info_icon.png')} style={styles.iconImage} />
            <Text style={styles.sectionTitleText}>关于</Text>
          </View>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/info_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>版本信息</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/author_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>关于作者</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item}>
            <Image source={require('./images/license_icon.png')} style={styles.iconImage} />
            <Text style={styles.itemText}>开源协议</Text>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  userInfo: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  username: {
    fontSize: 14,
    color: '#666',
  },
  description: {
    fontSize: 12,
    color: '#999',
  },
  arrowIcon: {
    padding: 10,
  },
  arrowText: {
    fontSize: 18,
    color: '#ccc',
  },
  content: {
    padding: 15,
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  iconImage: {
    width: 24,
    height: 24,
    marginRight: 10,
    resizeMode: 'contain',
  },
  itemText: {
    flex: 1,
    fontSize: 16,
  },
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitleText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
});

export default ProfilePage;