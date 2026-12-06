import 'package:flutter/material.dart';
import 'package:flutter_application/widgets/back.dart';

class SettingsApp extends StatelessWidget {
  const SettingsApp({ super.key });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Settings'),
        leading: const GoBack('/main'),
      ),
      body: Center(
        child: Text('This page will contain the settings of the application'),
      ),
    );
  }
}