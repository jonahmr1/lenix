import 'package:flutter/material.dart';
import 'package:flutter_application/pages/courses.dart';
import 'package:flutter_application/pages/home.dart';
import 'package:flutter_application/pages/settings.dart';
import 'package:flutter_application/types.dart';

const user = (
  name: 'Lenix',
  mail: 'contact@lenix.dev',
  icon: 'https://lenix.dev/icon.png',
);

const Map<String, PageData> routes = {
  'home': (label: 'Home', icon: Icons.home, child: Home()),
  'courses': (label: 'Courses', icon: Icons.menu_book_sharp, child: Courses()),
  'settings': (label: 'Settings', icon: Icons.settings, child: Settings()),
};
