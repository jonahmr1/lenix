import 'package:flutter/material.dart';
import 'package:flutter_application/constants.dart';
import 'package:flutter_application/widgets/back.dart';

class SettingsApp extends StatelessWidget {
  const SettingsApp({ super.key });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(routes['settings']?.label ?? 'ErrOR'),
        leading: const GoBack('/main'),
      ),
      body: Center(
        child: Text('This page will contain the settings of the application'),
      ),
    );
  }
}