import 'package:flutter/material.dart';
import 'package:flutter_application/pages/courses.dart';
import 'package:flutter_application/pages/settings.dart';

const user = (
  name: 'Lenix',
  mail: 'contact@lenix.dev',
  icon: 'https://lenix.dev/icon.png',
);

const routes = {
  'courses': (
    label: 'Courses',
    icon: Icons.menu_book_sharp,
    child: CoursesApp(),
  ),
  'settings': (label: 'Settings', icon: Icons.settings, child: SettingsApp()),
};
